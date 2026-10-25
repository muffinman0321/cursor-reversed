function JOe({
  containerElement: r,
  direction: e,
  isRtl: a,
  scrollOffset: s
}) {
  if (e === "horizontal" && a) switch (hYr()) {
    case "negative":
      return -s;
    case "positive-descending":
      {
        if (r) {
          const {
            clientWidth: l,
            scrollLeft: u,
            scrollWidth: p
          } = r;
          return p - l - u;
        }
        break;
      }
  }
  return s;
}
i(JOe, "Z");
function K$(r, e = "Assertion error") {
  if (!r) throw console.error(e), Error(e);
}
i(K$, "$");
function Tee(r, e) {
  if (r === e) return !0;
  if (!!r != !!e || (K$(r !== void 0), K$(e !== void 0), Object.keys(r).length !== Object.keys(e).length)) return !1;
  for (const a in r) if (!Object.is(e[a], r[a])) return !1;
  return !0;
}
i(Tee, "Y");
function Gen({
  cachedBounds: r,
  itemCount: e,
  itemSize: a
}) {
  if (e === 0) return 0;
  if (typeof a == "number") return e * a;
  {
    const s = r.get(r.size === 0 ? 0 : r.size - 1);
    K$(s !== void 0, "Unexpected bounds cache miss");
    const l = (s.scrollOffset + s.size) / r.size;
    return e * l;
  }
}
i(Gen, "fe");
function gYr({
  align: r,
  cachedBounds: e,
  index: a,
  itemCount: s,
  itemSize: l,
  containerScrollOffset: u,
  containerSize: p
}) {
  if (a < 0 || a >= s) throw RangeError(`Invalid index specified: ${a}`, {
    cause: `Index ${a} is not within the range of 0 - ${s - 1}`
  });
  const m = Gen({
      cachedBounds: e,
      itemCount: s,
      itemSize: l
    }),
    b = e.get(a),
    g = Math.max(0, Math.min(m - p, b.scrollOffset)),
    _ = Math.max(0, b.scrollOffset - p + b.size);
  switch (r === "smart" && (u >= _ && u <= g ? r = "auto" : r = "center"), r) {
    case "start":
      return g;
    case "end":
      return _;
    case "center":
      return b.scrollOffset <= p / 2 ? 0 : b.scrollOffset + b.size / 2 >= m - p / 2 ? m - p : b.scrollOffset + b.size / 2 - p / 2;
    case "auto":
    default:
      return u >= _ && u <= g ? u : u < _ ? _ : g;
  }
}
i(gYr, "we");
function Wen({
  cachedBounds: r,
  containerScrollOffset: e,
  containerSize: a,
  itemCount: s,
  overscanCount: l
}) {
  const u = s - 1;
  let p = 0,
    m = -1,
    b = 0,
    g = -1,
    _ = 0;
  for (; _ < u;) {
    const k = r.get(_);
    if (k.scrollOffset + k.size > e) break;
    _++;
  }
  for (p = _, b = Math.max(0, p - l); _ < u;) {
    const k = r.get(_);
    if (k.scrollOffset + k.size >= e + a) break;
    _++;
  }
  return m = Math.min(u, _), g = Math.min(s - 1, m + l), p < 0 && (p = 0, m = -1, b = 0, g = -1), {
    startIndexVisible: p,
    stopIndexVisible: m,
    startIndexOverscan: b,
    stopIndexOverscan: g
  };
}
i(Wen, "ie");
function bYr({
  itemCount: r,
  itemProps: e,
  itemSize: a
}) {
  const s = new Map();
  return {
    get(l) {
      for (K$(l < r, `Invalid index ${l}`); s.size - 1 < l;) {
        const p = s.size;
        let m;
        switch (typeof a) {
          case "function":
            {
              m = a(p, e);
              break;
            }
          case "number":
            {
              m = a;
              break;
            }
        }
        if (p === 0) s.set(p, {
          size: m,
          scrollOffset: 0
        });else {
          const b = s.get(p - 1);
          K$(b !== void 0, `Unexpected bounds cache miss for index ${l}`), s.set(p, {
            scrollOffset: b.scrollOffset + b.size,
            size: m
          });
        }
      }
      const u = s.get(l);
      return K$(u !== void 0, `Unexpected bounds cache miss for index ${l}`), u;
    },
    set(l, u) {
      s.set(l, u);
    },
    get size() {
      return s.size;
    }
  };
}
i(bYr, "me");
function yYr({
  itemCount: r,
  itemProps: e,
  itemSize: a
}) {
  return tB(() => bYr({
    itemCount: r,
    itemProps: e,
    itemSize: a
  }), [r, e, a]);
}
i(yYr, "Oe");
function wYr({
  containerSize: r,
  itemSize: e
}) {
  let a;
  switch (typeof e) {
    case "string":
      {
        K$(e.endsWith("%"), `Invalid item size: "${e}"; string values must be percentages (e.g. "100%")`), K$(r !== void 0, "Container size must be defined if a percentage item size is specified"), a = r * parseInt(e) / 100;
        break;
      }
    default:
      {
        a = e;
        break;
      }
  }
  return a;
}
i(wYr, "ye");
function _Yr({
  containerElement: r,
  containerStyle: e,
  defaultContainerSize: a = 0,
  direction: s,
  isRtl: l = !1,
  itemCount: u,
  itemProps: p,
  itemSize: m,
  onResize: b,
  overscanCount: g
}) {
  const [_, k] = bAt({
      startIndexVisible: 0,
      startIndexOverscan: 0,
      stopIndexVisible: -1,
      stopIndexOverscan: -1
    }),
    {
      startIndexVisible: x,
      startIndexOverscan: C,
      stopIndexVisible: E,
      stopIndexOverscan: A
    } = {
      startIndexVisible: Math.min(u - 1, _.startIndexVisible),
      startIndexOverscan: Math.min(u - 1, _.startIndexOverscan),
      stopIndexVisible: Math.min(u - 1, _.stopIndexVisible),
      stopIndexOverscan: Math.min(u - 1, _.stopIndexOverscan)
    },
    {
      height: $ = a,
      width: I = a
    } = mYr({
      defaultHeight: s === "vertical" ? a : void 0,
      defaultWidth: s === "horizontal" ? a : void 0,
      element: r,
      mode: s === "vertical" ? "only-height" : "only-width",
      style: e
    }),
    R = hYn({
      height: 0,
      width: 0
    }),
    M = s === "vertical" ? $ : I,
    P = wYr({
      containerSize: M,
      itemSize: m
    });
  mYn(() => {
    if (typeof b == "function") {
      const q = R.current;
      (q.height !== $ || q.width !== I) && (b({
        height: $,
        width: I
      }, {
        ...q
      }), q.height = $, q.width = I);
    }
  }, [$, b, I]);
  const j = yYr({
      itemCount: u,
      itemProps: p,
      itemSize: P
    }),
    L = g$e(q => j.get(q), [j]),
    z = g$e(() => Gen({
      cachedBounds: j,
      itemCount: u,
      itemSize: P
    }), [j, u, P]),
    B = g$e(q => {
      const H = JOe({
        containerElement: r,
        direction: s,
        isRtl: l,
        scrollOffset: q
      });
      return Wen({
        cachedBounds: j,
        containerScrollOffset: H,
        containerSize: M,
        itemCount: u,
        overscanCount: g
      });
    }, [j, r, M, s, l, u, g]);
  d0e(() => {
    const q = (s === "vertical" ? r?.scrollTop : r?.scrollLeft) ?? 0;
    k(B(q));
  }, [r, s, B]), d0e(() => {
    if (!r) return;
    const q = i(() => {
      k(H => {
        const {
            scrollLeft: Z,
            scrollTop: V
          } = r,
          K = JOe({
            containerElement: r,
            direction: s,
            isRtl: l,
            scrollOffset: s === "vertical" ? V : Z
          }),
          X = Wen({
            cachedBounds: j,
            containerScrollOffset: K,
            containerSize: M,
            itemCount: u,
            overscanCount: g
          });
        return Tee(X, H) ? H : X;
      });
    }, "p");
    return r.addEventListener("scroll", q), () => {
      r.removeEventListener("scroll", q);
    };
  }, [j, r, M, s, u, g]);
  const F = fYr(({
    align: q = "auto",
    containerScrollOffset: H,
    index: Z
  }) => {
    let V = gYr({
      align: q,
      cachedBounds: j,
      containerScrollOffset: H,
      containerSize: M,
      index: Z,
      itemCount: u,
      itemSize: P
    });
    if (r) {
      if (V = JOe({
        containerElement: r,
        direction: s,
        isRtl: l,
        scrollOffset: V
      }), typeof r.scrollTo != "function") {
        const K = B(V);
        Tee(_, K) || k(K);
      }
      return V;
    }
  });
  return {
    getCellBounds: L,
    getEstimatedSize: z,
    scrollToIndex: F,
    startIndexOverscan: C,
    startIndexVisible: x,
    stopIndexOverscan: A,
    stopIndexVisible: E
  };
}
i(_Yr, "ee");
function vYr(r) {
  return tB(() => r, Object.values(r));
}
i(vYr, "de");
function kYr(r, e) {
  const {
      ariaAttributes: a,
      style: s,
      ...l
    } = r,
    {
      ariaAttributes: u,
      style: p,
      ...m
    } = e;
  return Tee(a, u) && Tee(s, p) && Tee(l, m);
}
i(kYr, "ue");
function xYr(r) {
  return r != null && typeof r == "object" && "getAverageRowHeight" in r && typeof r.getAverageRowHeight == "function";
}
i(xYr, "ze");
var jPi = "data-react-window-index";
function Hen({
  children: r,
  className: e,
  defaultHeight: a = 0,
  listRef: s,
  onResize: l,
  onRowsRendered: u,
  overscanCount: p = 3,
  rowComponent: m,
  rowCount: b,
  rowHeight: g,
  rowProps: _,
  tagName: k = "div",
  style: x,
  ...C
}) {
  const E = vYr(_),
    A = tB(() => qwi(m, kYr), [m]),
    [$, I] = bAt(null),
    R = xYr(g),
    M = tB(() => R ? V => g.getRowHeight(V) ?? g.getAverageRowHeight() : g, [R, g]),
    {
      getCellBounds: P,
      getEstimatedSize: j,
      scrollToIndex: L,
      startIndexOverscan: z,
      startIndexVisible: B,
      stopIndexOverscan: F,
      stopIndexVisible: q
    } = _Yr({
      containerElement: $,
      containerStyle: x,
      defaultContainerSize: a,
      direction: "vertical",
      itemCount: b,
      itemProps: E,
      itemSize: M,
      onResize: l,
      overscanCount: p
    });
  Uwi(s, () => ({
    get element() {
      return $;
    },
    scrollToRow({
      align: V = "auto",
      behavior: K = "auto",
      index: X
    }) {
      const J = L({
        align: V,
        containerScrollOffset: $?.scrollTop ?? 0,
        index: X
      });
      typeof $?.scrollTo == "function" && $.scrollTo({
        behavior: K,
        top: J
      });
    }
  }), [$, L]), d0e(() => {
    if (!$) return;
    const V = Array.from($.children).filter((K, X) => {
      if (K.hasAttribute("aria-hidden")) return !1;
      const J = `${z + X}`;
      return K.setAttribute(jPi, J), !0;
    });
    if (R) return g.observeRowElements(V);
  }, [$, R, g, z, F]), fYn(() => {
    z >= 0 && F >= 0 && u && u({
      startIndex: B,
      stopIndex: q
    }, {
      startIndex: z,
      stopIndex: F
    });
  }, [u, z, B, F, q]);
  const H = tB(() => {
      const V = [];
      if (b > 0) for (let K = z; K <= F; K++) {
        const X = P(K);
        V.push(gYn(A, {
          ...E,
          ariaAttributes: {
            "aria-posinset": K + 1,
            "aria-setsize": b,
            role: "listitem"
          },
          key: K,
          index: K,
          style: {
            position: "absolute",
            left: 0,
            transform: `translateY(${X.scrollOffset}px)`,
            height: R ? void 0 : X.size,
            width: "100%"
          }
        }));
      }
      return V;
    }, [A, P, R, b, E, z, F]),
    Z = Bwi("div", {
      "aria-hidden": !0,
      style: {
        height: j(),
        width: "100%",
        zIndex: -1
      }
    });
  return gYn(k, {
    role: "list",
    ...C,
    className: e,
    ref: I,
    style: {
      position: "relative",
      maxHeight: "100%",
      flexGrow: 1,
      overflowY: "auto",
      ...x
    }
  }, H, r, Z);
}
i(Hen, "Ae"), s3(), K_();
var CYr = Wwi(null);
function Ven(r) {
  return String(r);
}
i(Ven, "virtualizedMenuRowTooltipTargetId");
function SYr(r) {
  const e = Hwi(CYr);
  if (!e) throw new Error(`${r} must be used within LegacyMenu.VirtualizedContent`);
  return e;
}
i(SYr, "useVirtualizedMenuItemContext");
function EYr(r) {
  const e = Gwi(10),
    {
      children: a,
      activeIndex: s,
      setIsOpen: l,
      getItemProps: u,
      listRef: p,
      closeOnSelect: m,
      onRowElementChange: b
    } = r;
  let g;
  e[0] !== s || e[1] !== m || e[2] !== u || e[3] !== p || e[4] !== b || e[5] !== l ? (g = {
    activeIndex: s,
    setIsOpen: l,
    getItemProps: u,
    listRef: p,
    closeOnSelect: m,
    onRowElementChange: b
  }, e[0] = s, e[1] = m, e[2] = u, e[3] = p, e[4] = b, e[5] = l, e[6] = g) : g = e[6];
  const _ = g;
  let k;
  return e[7] !== a || e[8] !== _ ? (k = Vwi(CYr.Provider, {
    value: _,
    children: a
  }), e[7] = a, e[8] = _, e[9] = k) : k = e[9], k;
}
i(EYr, "VirtualizedMenuItemProvider");
var LPi = 4,
  AYr = "ui-menu--virtualized";
function TYr(r) {
  const e = zwi(15),
    {
      index: a,
      style: s,
      items: l,
      activeIndex: u,
      renderItem: p,
      onMouseMove: m
    } = r,
    b = l[a],
    g = u === a;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = LXr(), e[0] = _) : _ = e[0];
  const k = _,
    x = k.className;
  let C;
  e[1] !== s ? (C = {
    ...s,
    ...k.style
  }, e[1] = s, e[2] = C) : C = e[2];
  let E;
  e[3] !== a || e[4] !== m ? (E = i(I => m(a, I), "t4"), e[3] = a, e[4] = m, e[5] = E) : E = e[5];
  let A;
  e[6] !== a || e[7] !== g || e[8] !== b || e[9] !== p ? (A = p(b, a, g), e[6] = a, e[7] = g, e[8] = b, e[9] = p, e[10] = A) : A = e[10];
  let $;
  return e[11] !== C || e[12] !== E || e[13] !== A ? ($ = g0("div", {
    className: x,
    style: C,
    onMouseMove: E,
    children: A
  }), e[11] = C, e[12] = E, e[13] = A, e[14] = $) : $ = e[14], $;
}
i(TYr, "RowComponent");
function $Yr({
  items: r,
  itemHeight: e,
  renderItem: a,
  getItemLabel: s,
  header: l,
  footer: u,
  emptyState: p,
  "aria-label": m,
  className: b,
  style: g,
  surfaceStyle: _,
  maxHeight: k,
  width: x = "200px",
  size: C,
  backdrop: E,
  closeOnSelect: A = !0,
  overscanCount: $ = 5,
  getItemKey: I,
  onPreserveActiveIndex: R,
  tooltipFollowsActiveIndex: M = !1,
  renderActivePreview: P,
  ref: j
}) {
  const L = rP(),
    {
      isOpen: z,
      isMounted: B,
      activeIndex: F,
      setActiveIndex: q,
      setIsOpen: H,
      virtualFocus: Z,
      enableHover: V,
      nodeId: K,
      listRef: X,
      labelsRef: J,
      searchValue: te,
      refs: ne,
      floatingStyles: ie,
      middlewareData: W,
      transitionStyles: oe,
      context: le,
      getFloatingProps: Q,
      getItemProps: ce,
      dismissCauseRef: de,
      returnFocusOnSelect: pe,
      returnFocus: ye
    } = dj("LegacyMenu.VirtualizedContent"),
    ue = Wk(null),
    ge = Wk(null),
    we = Wk(F);
  we.current = F;
  const Ce = Wk(null),
    [Ae, Se] = pYn(null),
    [je, He] = pYn(null),
    Ue = E ?? !V,
    et = a0e(),
    {
      portalLayerStyles: ut
    } = o3("popover", B),
    nt = Wk(null),
    Ve = Wk(void 0),
    Ie = Wk(r),
    De = Wk(F),
    Ze = Wk(null);
  dYn(() => {
    s ? J.current = r.map(Ke => s(Ke)) : J.current = r.map(() => null), X.current.length !== r.length && (X.current.length = r.length);
  }, [r, s, J, X]), gAt(() => {
    const Ke = Ie.current !== r,
      $r = De.current !== F;
    if (Ie.current = r, De.current = F, I === void 0 || F == null) {
      Ve.current = void 0;
      return;
    }
    const Dr = Ve.current;
    if (Ke && !$r && Dr !== void 0) {
      const Vn = r.findIndex(mr => I(mr) === Dr);
      if (Vn >= 0 && Vn !== F) {
        Ze.current = Vn, R === void 0 ? q(Vn) : R(Vn);
        return;
      }
    }
    const Hi = r[F];
    Ve.current = Hi === void 0 ? void 0 : I(Hi);
  }, [F, I, r, R, q]);
  const Ge = le.placement.startsWith("top"),
    at = Ge && B ? W.bottomAnchor?.bottom ?? null : null,
    Me = Wk(null);
  gAt(() => {
    if (!z) {
      Me.current = null, nt.current = null;
      return;
    }
    if (F == null || Me.current === F) return;
    Me.current = F;
    const Ke = Ze.current === F;
    if (Ze.current = null, Ke) return;
    const $r = nt.current === F;
    nt.current = null, !$r && (F < 0 || F >= r.length || ge.current?.scrollToRow({
      index: F,
      align: "smart",
      behavior: "instant"
    }));
  }, [z, F, r.length]);
  const We = Wk(te),
    re = Wk(z);
  dYn(() => {
    const Ke = We.current,
      $r = re.current;
    We.current = te, re.current = z, !(!z || !$r || Ke === te) && (r.length > 0 && ge.current?.scrollToRow({
      index: 0,
      align: "start",
      behavior: "instant"
    }), q(r.length > 0 ? 0 : null));
  }, [z, r.length, te, q]);
  const Je = lY((Ke, $r) => {
    Ce.current = Ke, Se(Dr => Dr === Ke ? Dr : Ke), He(Dr => Dr === $r ? Dr : $r);
  }, []);
  gAt(() => {
    if (!z || F == null || F < 0 || F >= r.length) {
      Je(null, null);
      return;
    }
    const Ke = X.current[F];
    Ke != null && Je(Ke, F);
  }, [F, z, r.length, X, Je]);
  const rt = lY((Ke, $r) => {
      Ke === we.current && $r != null && Je($r, Ke);
    }, [Je]),
    lt = Wk(null),
    Fe = lY((Ke, $r) => {
      const Dr = lt.current;
      lt.current = {
        x: $r.clientX,
        y: $r.clientY
      }, !(Dr !== null && Dr.x === $r.clientX && Dr.y === $r.clientY) && F !== Ke && (nt.current = Ke, q(Ke));
    }, [F, q]),
    ze = lY(Ke => {
      Ke.key === "Escape" && (de.current = "escape");
    }, [de]),
    Re = lY(Ke => {
      et(Ke.nativeEvent) && (de.current = "backdrop", H(!1));
    }, [de, H, et]),
    vt = lY(Ke => {
      if (!et(Ke.nativeEvent)) return;
      Ke.preventDefault(), de.current = "backdrop", H(!1);
      const Hi = document.elementsFromPoint(Ke.clientX, Ke.clientY).find(Vn => !Vn.classList.contains(Nen));
      Hi && Hi.dispatchEvent(new MouseEvent("contextmenu", {
        bubbles: !0,
        cancelable: !0,
        view: window,
        clientX: Ke.clientX,
        clientY: Ke.clientY,
        screenX: Ke.screenX,
        screenY: Ke.screenY,
        button: Ke.button,
        buttons: Ke.buttons,
        ctrlKey: Ke.ctrlKey,
        shiftKey: Ke.shiftKey,
        altKey: Ke.altKey,
        metaKey: Ke.metaKey
      }));
    }, [de, H, et]),
    Rt = ev([ne.setFloating, ue, j]),
    ht = a3();
  if (!B) return null;
  const wt = k ?? jMi,
    dn = typeof e == "number" ? r.length * e : r.reduce((Ke, $r, Dr) => Ke + e(Dr), 0),
    Vt = Math.min(dn, Math.max(0, wt - LPi * 2)),
    bn = C ?? L?.menuSize ?? "sm",
    St = {
      ...ie,
      ...oe,
      ...g,
      ...$Oe({
        width: x
      }),
      ...ut,
      ...(Ge && at !== null ? {
        top: "auto",
        bottom: at
      } : {}),
      ...IOe({
        isOpen: z,
        isPositioned: le.isPositioned
      })
    },
    qt = Ren(ut),
    fn = DOe({
      className: b ? `${AYr} ${b}` : AYr,
      size: bn,
      style: St,
      surfaceStyle: _
    }),
    Rn = zOe(),
    Hn = BOe(),
    Gt = OOe(),
    vn = FOe(!0),
    On = DXr(),
    Bn = qOe(),
    pr = z && je != null && je >= 0 && je < r.length && Ae != null && P != null ? P(je, {
      rowElement: Ae,
      menuContentElement: ue.current
    }) : null,
    on = pr != null && Ae != null;
  let zn;
  M && (zn = F == null ? null : Ven(F));
  const gn = {
    items: r,
    activeIndex: F,
    renderItem: a,
    onMouseMove: Fe
  };
  return bYn(KY, {
    ...(ht ? {
      root: ht
    } : {}),
    children: [Ue && g0("div", {
      className: qt.className,
      style: qt.style,
      "data-component": "menu-backdrop",
      onClick: Re,
      onContextMenu: vt,
      role: "none"
    }), g0(dfe, {
      context: le,
      initialFocus: -1,
      returnFocus: ye ?? (de.current !== "backdrop" && (de.current !== "selection" || pe)),
      modal: !Z && z,
      children: g0("div", {
        ref: Rt,
        className: fn.className,
        style: fn.style,
        tabIndex: -1,
        "data-component": "menu-popup",
        "data-virtualized": "",
        "data-size": bn,
        ...Q({
          "aria-label": m ?? "Menu",
          "aria-labelledby": void 0,
          onKeyDown: ze,
          onMouseDown: Z ? Ke => {
            Ke.stopPropagation();
          } : void 0
        }),
        children: g0(t3, {
          menuSize: bn,
          children: g0("div", {
            className: Rn.className,
            style: Rn.style,
            "data-component": "menu-layout",
            role: "none",
            children: g0(WQ, {
              dismiss: !z,
              children: g0(KOe, {
                layerNodeId: K,
                controlledTargetId: zn,
                children: g0(EYr, {
                  activeIndex: F,
                  setIsOpen: H,
                  getItemProps: ce,
                  listRef: X,
                  closeOnSelect: A,
                  onRowElementChange: rt,
                  children: bYn(l0e, {
                    children: [l != null ? g0("div", {
                      className: Hn.className,
                      style: Hn.style,
                      "data-component": "menu-header",
                      children: g0(A8, {
                        value: "header",
                        children: l
                      })
                    }) : null, r.length > 0 ? g0("div", {
                      className: Gt.className,
                      style: Gt.style,
                      "data-component": "menu-content",
                      children: g0("div", {
                        className: vn.className,
                        style: vn.style,
                        "data-component": "menu-list",
                        role: "presentation",
                        children: g0(Hen, {
                          listRef: ge,
                          className: On.className,
                          role: "none",
                          rowComponent: TYr,
                          rowProps: gn,
                          rowCount: r.length,
                          rowHeight: e,
                          overscanCount: $,
                          "data-native-scrollbar": "none",
                          style: {
                            height: Vt
                          }
                        })
                      })
                    }) : p, u != null ? g0("div", {
                      className: Bn.className,
                      style: Bn.style,
                      "data-component": "menu-footer",
                      children: g0(A8, {
                        value: "footer",
                        children: u
                      })
                    }) : null, P != null ? g0(qen, {
                      open: on,
                      placement: "right-start",
                      anchorRef: Ce,
                      offset: 6,
                      closeOnSelect: !1,
                      virtualFocus: !0,
                      children: on ? pr : null
                    }) : null]
                  })
                })
              })
            })
          })
        })
      })
    })]
  });
}
i($Yr, "VirtualizedMenuContent");
function IYr(r) {
  const e = Zwi(79),
    {
      index: a,
      children: s,
      disabled: l,
      onSelect: u,
      onMouseDown: p,
      leading: m,
      leadingStyle: b,
      contentStyle: g,
      trailing: _,
      trailingStyle: k,
      wideLeftSection: x,
      tooltip: C,
      tooltipContentKey: E,
      closeOnSelect: A,
      description: $,
      variant: I,
      checked: R,
      ref: M
    } = r,
    P = l === void 0 ? !1 : l,
    j = x === void 0 ? !1 : x,
    L = I === void 0 ? "default" : I,
    {
      shouldAllowPointerInteraction: z,
      virtualFocus: B,
      activeDescendantIdPrefix: F
    } = dj("LegacyMenu.VirtualizedItem"),
    q = Eee(),
    {
      activeIndex: H,
      setIsOpen: Z,
      getItemProps: V,
      listRef: K,
      closeOnSelect: X,
      onRowElementChange: J
    } = SYr("LegacyMenu.VirtualizedItem"),
    te = A ?? X ?? !0,
    ne = H === a;
  let ie;
  e[0] !== M || e[1] !== a || e[2] !== K || e[3] !== J ? (ie = i(ht => {
    K.current[a] = ht, J?.(a, ht), typeof M == "function" ? M(ht) : M && (M.current = ht);
  }, "t4"), e[0] = M, e[1] = a, e[2] = K, e[3] = J, e[4] = ie) : ie = e[4];
  const W = ie;
  let oe;
  e[5] !== te || e[6] !== P || e[7] !== u || e[8] !== Z ? (oe = i(() => {
    if (P) return;
    const ht = {
      defaultPrevented: !1,
      preventDefault: i(() => {
        ht.defaultPrevented = !0;
      }, "preventDefault")
    };
    u?.(ht), te && !ht.defaultPrevented && Z(!1);
  }, "t5"), e[5] = te, e[6] = P, e[7] = u, e[8] = Z, e[9] = oe) : oe = e[9];
  const le = oe;
  let Q;
  e[10] !== le || e[11] !== z ? (Q = i(ht => {
    if (!z(ht.nativeEvent)) {
      ht.preventDefault(), ht.stopPropagation();
      return;
    }
    le();
  }, "t6"), e[10] = le, e[11] = z, e[12] = Q) : Q = e[12];
  const ce = Q;
  let de;
  e[13] !== P || e[14] !== le ? (de = i(ht => {
    P || (ht.key === "Enter" || ht.key === " ") && (ht.preventDefault(), le());
  }, "t7"), e[13] = P, e[14] = le, e[15] = de) : de = e[15];
  const pe = de;
  let ye;
  e[16] !== p || e[17] !== z || e[18] !== B ? (ye = i(ht => {
    if (!z(ht.nativeEvent)) {
      ht.preventDefault(), ht.stopPropagation();
      return;
    }
    p?.(ht), !ht.defaultPrevented && B && ht.preventDefault();
  }, "t8"), e[16] = p, e[17] = z, e[18] = B, e[19] = ye) : ye = e[19];
  const ue = ye;
  let ge;
  e[20] !== F || e[21] !== V || e[22] !== ce || e[23] !== pe || e[24] !== ue || e[25] !== a ? (ge = V({
    ...xee(F, a),
    onClick: ce,
    onKeyDown: pe,
    onMouseDown: ue
  }), e[20] = F, e[21] = V, e[22] = ce, e[23] = pe, e[24] = ue, e[25] = a, e[26] = ge) : ge = e[26];
  let we;
  if (e[27] !== ge) {
    const {
      onMouseMove: ht,
      onPointerLeave: wt,
      ...dn
    } = ge;
    we = dn, e[27] = ge, e[28] = we;
  } else we = e[28];
  let Ce;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (Ce = UOe(), e[29] = Ce) : Ce = e[29];
  const Ae = Ce;
  let Se;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (Se = GOe(), e[30] = Se) : Se = e[30];
  const je = Se;
  let He;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (He = WOe(), e[31] = He) : He = e[31];
  const Ue = He;
  let et;
  e[32] !== s || e[33] !== $ ? (et = $ != null ? Kwi("div", {
    className: Ae.className,
    style: Ae.style,
    children: [uY("div", {
      className: je.className,
      style: je.style,
      children: s
    }), uY("div", {
      className: Ue.className,
      style: Ue.style,
      "data-component": "menu-item-description",
      children: $
    })]
  }) : s, e[32] = s, e[33] = $, e[34] = et) : et = e[34];
  const ut = et;
  let nt;
  e[35] !== P || e[36] !== ne || e[37] !== q || e[38] !== L ? (nt = c0e({
    disabled: P,
    focused: ne,
    inSubmenu: q,
    variant: L
  }), e[35] = P, e[36] = ne, e[37] = q, e[38] = L, e[39] = nt) : nt = e[39];
  const Ve = nt,
    Ie = R !== void 0;
  let De;
  e[40] !== R || e[41] !== P || e[42] !== Ie || e[43] !== m ? (De = Ie && m == null ? uY(b8, {
    checked: R,
    disabled: P
  }) : m, e[40] = R, e[41] = P, e[42] = Ie, e[43] = m, e[44] = De) : De = e[44];
  const Ze = De;
  let Ge;
  e[45] !== R || e[46] !== Ie ? (Ge = Ie ? {
    role: "menuitemcheckbox",
    "aria-checked": R,
    "data-checked": R || void 0
  } : {
    role: "menuitem"
  }, e[45] = R, e[46] = Ie, e[47] = Ge) : Ge = e[47];
  const at = Ge,
    Me = ne ? 0 : -1,
    We = P || void 0,
    re = P || void 0,
    Je = ne || void 0,
    rt = $ != null || void 0,
    lt = L !== "default" ? L : void 0,
    Fe = j || void 0;
  let ze;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (ze = {
    [vee]: "body"
  }, e[48] = ze) : ze = e[48];
  let Re;
  e[49] !== ut || e[50] !== g || e[51] !== P || e[52] !== b || e[53] !== Ze || e[54] !== _ || e[55] !== k || e[56] !== j ? (Re = uY(pj, {
    disabled: P,
    leading: Ze,
    leadingStyle: b,
    contentStyle: g,
    trailing: _,
    trailingStyle: k,
    wideLeft: j,
    children: ut
  }), e[49] = ut, e[50] = g, e[51] = P, e[52] = b, e[53] = Ze, e[54] = _, e[55] = k, e[56] = j, e[57] = Re) : Re = e[57];
  let vt;
  e[58] !== we || e[59] !== W || e[60] !== at || e[61] !== Ve.className || e[62] !== Ve.style || e[63] !== Me || e[64] !== We || e[65] !== re || e[66] !== Je || e[67] !== rt || e[68] !== lt || e[69] !== Fe || e[70] !== Re ? (vt = uY("li", {
    ref: W,
    ...at,
    tabIndex: Me,
    "aria-disabled": We,
    "data-component": "menu-row",
    "data-disabled": re,
    "data-focused": Je,
    "data-has-description": rt,
    "data-variant": lt,
    "data-wide-left": Fe,
    ...ze,
    className: Ve.className,
    style: Ve.style,
    ...we,
    children: Re
  }), e[58] = we, e[59] = W, e[60] = at, e[61] = Ve.className, e[62] = Ve.style, e[63] = Me, e[64] = We, e[65] = re, e[66] = Je, e[67] = rt, e[68] = lt, e[69] = Fe, e[70] = Re, e[71] = vt) : vt = e[71];
  const Rt = vt;
  if (C != null) {
    let ht;
    e[72] !== a ? (ht = Ven(a), e[72] = a, e[73] = ht) : ht = e[73];
    let wt;
    return e[74] !== Rt || e[75] !== ht || e[76] !== C || e[77] !== E ? (wt = uY(See, {
      content: C,
      contentKey: E,
      targetId: ht,
      children: Rt
    }), e[74] = Rt, e[75] = ht, e[76] = C, e[77] = E, e[78] = wt) : wt = e[78], wt;
  }
  return Rt;
}
i(IYr, "VirtualizedMenuItem");
function Zen(r) {
  const e = Qpe(20),
    {
      children: a,
      open: s,
      defaultOpen: l,
      onOpenChange: u,
      activeIndex: p,
      onActiveIndexChange: m,
      placement: b,
      offset: g,
      flip: _,
      closeOnSelect: k,
      instantClose: x,
      instantTransitions: C,
      returnFocusOnSelect: E,
      returnFocus: A,
      focusItemOnOpen: $,
      virtualFocus: I,
      shouldKeepOpenDuringDrag: R,
      lockPositionWhileOpen: M,
      dismissOnReferenceScroll: P
    } = r;
  let j;
  return e[0] !== p || e[1] !== a || e[2] !== k || e[3] !== l || e[4] !== P || e[5] !== _ || e[6] !== $ || e[7] !== x || e[8] !== C || e[9] !== M || e[10] !== g || e[11] !== m || e[12] !== u || e[13] !== s || e[14] !== b || e[15] !== A || e[16] !== E || e[17] !== R || e[18] !== I ? (j = b$e(MKr, {
    open: s,
    defaultOpen: l,
    onOpenChange: u,
    activeIndex: p,
    onActiveIndexChange: m,
    placement: b,
    offset: g,
    flip: _,
    closeOnSelect: k,
    instantClose: x,
    instantTransitions: C,
    returnFocusOnSelect: E,
    returnFocus: A,
    focusItemOnOpen: $,
    virtualFocus: I,
    shouldKeepOpenDuringDrag: R,
    lockPositionWhileOpen: M,
    dismissOnReferenceScroll: P,
    children: a
  }), e[0] = p, e[1] = a, e[2] = k, e[3] = l, e[4] = P, e[5] = _, e[6] = $, e[7] = x, e[8] = C, e[9] = M, e[10] = g, e[11] = m, e[12] = u, e[13] = s, e[14] = b, e[15] = A, e[16] = E, e[17] = R, e[18] = I, e[19] = j) : j = e[19], j;
}
i(Zen, "MenuComponent");
function NYr(r) {
  const e = Qpe(4);
  if (GT() === null) {
    let l;
    return e[0] !== r ? (l = b$e(Lrr, {
      children: b$e(Zen, {
        ...r
      })
    }), e[0] = r, e[1] = l) : l = e[1], l;
  }
  let s;
  return e[2] !== r ? (s = b$e(Zen, {
    ...r
  }), e[2] = r, e[3] = s) : s = e[3], s;
}
i(NYr, "MenuRoot");
function Ken(r, e, a) {
  const s = Qpe(7);
  let l, u;
  s[0] !== a ? ({
    ref: u,
    ...l
  } = a, s[0] = a, s[1] = l, s[2] = u) : (l = s[1], u = s[2]);
  let p;
  s[3] !== r || s[4] !== l || s[5] !== u ? (p = {
    defaultTagName: "button",
    props: l,
    ref: u,
    render: r
  }, s[3] = r, s[4] = l, s[5] = u, s[6] = p) : p = s[6];
  const m = Kbe(p);
  return e ? r : m;
}
i(Ken, "useRenderedMenuTrigger");
function RYr(r) {
  const e = Qpe(2),
    {
      children: a,
      disabled: s
    } = r,
    l = s === void 0 ? !1 : s,
    {
      getTriggerProps: u
    } = dj("LegacyMenu.Trigger");
  let p;
  return e[0] !== u ? (p = u(), e[0] = u, e[1] = p) : p = e[1], Ken(a, l, p);
}
i(RYr, "MenuTrigger");
function MYr(r) {
  const e = Qpe(25),
    {
      children: a,
      onClick: s,
      disabled: l
    } = r,
    u = l === void 0 ? !1 : l,
    {
      getTriggerProps: p,
      setHasHoverTrigger: m,
      setIsOpen: b
    } = dj("LegacyMenu.HoverTrigger");
  let g, _;
  e[0] !== u || e[1] !== m ? (g = i(() => {
    if (!u) return m(!0), () => m(!1);
  }, "t2"), _ = [u, m], e[0] = u, e[1] = m, e[2] = g, e[3] = _) : (g = e[2], _ = e[3]), A2i(g, _);
  let k, x, C, E, A, $, I;
  if (e[4] !== a || e[5] !== u || e[6] !== p || e[7] !== s || e[8] !== b) {
    const M = p();
    $ = Ken, I = a, k = u, x = M;
    let P;
    e[16] !== b ? (P = i(L => {
      L.button === 2 && b(!1);
    }, "t11"), e[16] = b, e[17] = P) : P = e[17], C = Lq(void 0, Lq(M.onPointerDown, P));
    let j;
    e[18] !== b ? (j = i(L => {
      b(!1), L.stopPropagation();
    }, "t12"), e[18] = b, e[19] = j) : j = e[19], E = Lq(void 0, Lq(M.onContextMenu, j)), A = Lq(s, L => {
      M.onClick?.(L);
    }), e[4] = a, e[5] = u, e[6] = p, e[7] = s, e[8] = b, e[9] = k, e[10] = x, e[11] = C, e[12] = E, e[13] = A, e[14] = $, e[15] = I;
  } else k = e[9], x = e[10], C = e[11], E = e[12], A = e[13], $ = e[14], I = e[15];
  let R;
  return e[20] !== x || e[21] !== C || e[22] !== E || e[23] !== A ? (R = {
    ...x,
    onPointerDown: C,
    onContextMenu: E,
    onClick: A
  }, e[20] = x, e[21] = C, e[22] = E, e[23] = A, e[24] = R) : R = e[24], $(I, k, R);
}
i(MYr, "MenuHoverTrigger");
var DPi = Object.assign(qen, {
    useContext: QXr
  }),
  Bi = Object.assign(NYr, {
    useContext: xen,
    useLayerContext: Z$,
    Trigger: RYr,
    HoverTrigger: MYr,
    Content: eYr,
    Item: Den,
    CheckboxItem: VXr,
    TextItem: dYr,
    SwitchItem: lYr,
    Section: aYr,
    SearchInput: rYr,
    EmptyState: tYr,
    LoadingState: nYr,
    ExpandableSection: GXr,
    ExpandableSectionTrigger: WXr,
    ExpandableSectionContent: HXr,
    SubMenu: DPi,
    SubMenuItem: sYr,
    SubMenuTrigger: oYr,
    SubMenuContent: cYr,
    VirtualizedContent: $Yr,
    VirtualizedItem: IYr,
    VirtualizedSectionHeader: pYr
  });
function Xen(r) {
  return typeof r.label == "string" ? r.label : r.id;
}
i(Xen, "footerActionLabel");
function PYr(r) {
  const e = m$e(12),
    {
      action: a
    } = r,
    s = typeof a.label == "string" ? a.label : void 0;
  let l;
  e[0] !== a.disabled || e[1] !== a.icon || e[2] !== a.label || e[3] !== s ? (l = N4(Bi.SubMenuTrigger, {
    disabled: a.disabled,
    label: s,
    leading: a.icon,
    children: a.label
  }), e[0] = a.disabled, e[1] = a.icon, e[2] = a.label, e[3] = s, e[4] = l) : l = e[4];
  let u;
  e[5] !== a.subActions ? (u = a.subActions.map(jYr), e[5] = a.subActions, e[6] = u) : u = e[6];
  let p;
  e[7] !== u ? (p = N4(Bi.SubMenuContent, {
    width: 180,
    children: u
  }), e[7] = u, e[8] = p) : p = e[8];
  let m;
  return e[9] !== l || e[10] !== p ? (m = yYn(Bi.SubMenu, {
    children: [l, p]
  }), e[9] = l, e[10] = p, e[11] = m) : m = e[11], m;
}
i(PYr, "ScmPickerFooterSubmenuAction");
function jYr(r) {
  return N4(Bi.Item, {
    disabled: r.disabled,
    ignoreSearch: !0,
    leading: r.icon,
    onSelect: () => {
      r.onClick?.();
    },
    children: r.label
  }, r.id);
}
i(jYr, "_temp");
function LYr(r) {
  const e = m$e(15),
    {
      action: a
    } = r;
  let s;
  e[0] !== a ? (s = Xen(a), e[0] = a, e[1] = s) : s = e[1];
  const l = s;
  let u;
  e[2] !== a.disabled || e[3] !== a.icon || e[4] !== a.id || e[5] !== a.label ? (u = N4(mn.SubMenuTrigger, {
    disabled: a.disabled,
    leading: a.icon,
    value: a.id,
    children: a.label
  }), e[2] = a.disabled, e[3] = a.icon, e[4] = a.id, e[5] = a.label, e[6] = u) : u = e[6];
  let p;
  e[7] !== a.subActions ? (p = a.subActions.map(DYr), e[7] = a.subActions, e[8] = p) : p = e[8];
  let m;
  e[9] !== l || e[10] !== p ? (m = N4(mn.SubMenuContent, {
    "aria-label": l,
    width: 180,
    children: p
  }), e[9] = l, e[10] = p, e[11] = m) : m = e[11];
  let b;
  return e[12] !== u || e[13] !== m ? (b = yYn(mn.SubMenu, {
    children: [u, m]
  }), e[12] = u, e[13] = m, e[14] = b) : b = e[14], b;
}
i(LYr, "SearchMenuFooterSubmenuAction");
function DYr(r) {
  return N4(ln.Item, {
    disabled: r.disabled,
    leading: r.icon,
    onSelect: () => {
      r.onClick?.();
    },
    children: r.label
  }, r.id);
}
i(DYr, "_temp2");
function FYr(r) {
  const e = m$e(14),
    {
      action: a
    } = r;
  if (a.subActions !== void 0 && a.subActions.length > 0) {
    let p;
    return e[0] !== a ? (p = N4(LYr, {
      action: {
        ...a,
        subActions: a.subActions
      }
    }), e[0] = a, e[1] = p) : p = e[1], p;
  }
  let s;
  e[2] !== a ? (s = i(p => {
    p.preventDefault(), a.onClick?.();
  }, "t1"), e[2] = a, e[3] = s) : s = e[3];
  let l;
  e[4] !== a.rightSlot || e[5] !== a.selected ? (l = a.rightSlot ?? (a.selected === !0 ? N4(mn.ItemIndicator, {
    variant: "check"
  }) : void 0), e[4] = a.rightSlot, e[5] = a.selected, e[6] = l) : l = e[6];
  let u;
  return e[7] !== a.disabled || e[8] !== a.icon || e[9] !== a.id || e[10] !== a.label || e[11] !== s || e[12] !== l ? (u = N4(mn.Item, {
    disabled: a.disabled,
    leading: a.icon,
    onSelect: s,
    trailing: l,
    value: a.id,
    children: a.label
  }), e[7] = a.disabled, e[8] = a.icon, e[9] = a.id, e[10] = a.label, e[11] = s, e[12] = l, e[13] = u) : u = e[13], u;
}
i(FYr, "ScmPickerFooterActionItem");
function OYr(r) {
  const e = m$e(4),
    {
      actions: a
    } = r;
  if (a.length === 0) return null;
  let s;
  e[0] !== a ? (s = a.map(zYr), e[0] = a, e[1] = s) : s = e[1];
  let l;
  return e[2] !== s ? (l = N4(Xwi, {
    children: s
  }), e[2] = s, e[3] = l) : l = e[3], l;
}
i(OYr, "ScmPickerFooterActions");