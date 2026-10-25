var YD = N({
    "handleInputPress.mjs"() {
      dr(), Xt(), Yt(), ya(), a(kw, "handleInputPress");
    }
  }),
  XD,
  nQ = N({
    "ComboboxInputGroup.mjs"() {
      "use client";

      $t(), ot(), vn(), rr(), xw(), YD(), Ki(), ya(), XD = E7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            ...c
          } = t,
          {
            state: s
          } = Go(),
          m = nr(),
          l = m.useState("open"),
          u = m.useState("disabled"),
          d = m.useState("readOnly"),
          p = m.useState("hasSelectedValue"),
          h = m.useState("selectionMode"),
          f = jp(m),
          g = u,
          x = gs(),
          w = {
            ...s,
            open: l,
            disabled: g,
            readOnly: d,
            popupSide: f,
            listEmpty: x,
            placeholder: h === "none" ? !1 : !p
          },
          y = Fe(b => {
            m.set("inputGroupElement", b);
          });
        return et("div", t, {
          ref: [r, y],
          props: [{
            role: "group",
            onMouseDown(b) {
              kw(b, m, g, C => tt(m.context.chipsContainerRef.current, C));
            }
          }, c],
          state: w,
          stateAttributesMapping: Up
        });
      }, "ComboboxInputGroup"));
    }
  }),
  qD,
  aQ = N({
    "ComboboxTrigger.mjs"() {
      "use client";

      $t(), wa(), so(), ot(), qa(), rr(), xw(), vn(), ds(), xn(), aD(), Xt(), Yt(), zo(), vl(), Np(), Fp(), Ki(), qD = Mk.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            nativeButton: i = !0,
            disabled: c = !1,
            id: s,
            style: m,
            ...l
          } = t,
          {
            state: u,
            disabled: d,
            setTouched: p,
            setFocused: h,
            validationMode: f,
            validation: g
          } = Go(),
          {
            labelId: x
          } = zi(),
          v = nr(),
          w = v.useState("selectionMode"),
          y = v.useState("disabled"),
          b = v.useState("readOnly"),
          C = v.useState("required"),
          I = v.useState("positionerElement"),
          E = v.useState("listElement"),
          S = v.useState("popupId"),
          T = v.useState("triggerProps"),
          k = v.useState("inputInsidePopup"),
          A = v.useState("id"),
          M = v.useState("labelId"),
          R = v.useState("open"),
          _ = v.useState("selectedValue"),
          B = v.useState("activeIndex"),
          G = v.useState("selectedIndex"),
          j = v.useState("hasSelectedValue"),
          L = Cl(),
          K = Lp(),
          V = Eo(),
          W = d || y || c,
          ee = gs(),
          Z = jp(v);
        ps({
          id: k ? s : void 0
        });
        const z = k ? s ?? A : s,
          ne = Hb(x, M);
        let pe;
        R && k ? pe = S ?? lw(A) : R && (pe = E?.id);
        const me = Mk.useRef("");
        function X(ge) {
          me.current = ge.pointerType;
        }
        a(X, "trackPointerType");
        const {
            reference: Le
          } = $v(L, {
            enabled: !R && !b && !y && w === "single",
            listRef: v.context.labelsRef,
            activeIndex: B,
            selectedIndex: G,
            onMatch(ge) {
              const le = v.context.valuesRef.current[ge];
              le !== void 0 && v.context.setSelectedValue(le, We(Ee.none));
            }
          }),
          {
            reference: we
          } = cl(L, {
            enabled: !y,
            event: "mousedown"
          }),
          {
            buttonRef: Pe,
            getButtonProps: Q
          } = pn({
            native: i,
            disabled: W
          }),
          he = {
            ...u,
            readOnly: b,
            open: R,
            disabled: W,
            popupSide: Z,
            listEmpty: ee,
            placeholder: w === "none" ? !1 : !j
          },
          Te = Fe(ge => {
            v.set("triggerElement", ge);
          });
        return et("button", t, {
          ref: [r, Pe, Te],
          state: he,
          props: [T, we, Le, {
            id: z,
            tabIndex: k ? 0 : -1,
            role: k ? "combobox" : void 0,
            "aria-expanded": R,
            "aria-haspopup": k ? "dialog" : "listbox",
            "aria-controls": pe,
            "aria-required": k && C || void 0,
            "aria-readonly": k && b || void 0,
            "aria-labelledby": ne,
            onPointerDown: X,
            onPointerEnter: X,
            onFocus() {
              h(!0), !W && V.start(0, v.context.forceMount);
            },
            onBlur(ge) {
              if (!tt(I, ge.relatedTarget) && (p(!0), h(!1), f === "onBlur")) {
                const le = w === "none" ? K : _;
                g.commit(le);
              }
            },
            onMouseDown(ge) {
              if (W || (k || L.set("domReferenceElement", ge.currentTarget), v.context.forceMount(), me.current !== "touch" && (v.context.inputRef.current?.focus(), k || ge.preventDefault()), R)) return;
              const le = Dt(ge.currentTarget);
              function re(oe) {
                const be = v.state.triggerElement;
                if (!be) return;
                const Re = Fr(oe),
                  Se = v.state.positionerElement,
                  ue = v.state.listElement;
                tt(be, Re) || tt(Se, Re) || tt(ue, Re) || zb(oe, be) || v.context.setOpen(!1, We(Ee.cancelOpen, oe));
              }
              a(re, "handleMouseUp"), k && le.addEventListener("mouseup", re, {
                once: !0
              });
            },
            onKeyDown(ge) {
              (ge.key === "ArrowDown" || ge.key === "ArrowUp") && (Jt(ge), v.context.setOpen(!0, We(Ee.listNavigation, ge.nativeEvent)), v.context.inputRef.current?.focus());
            }
          }, g.getValidationProps(W, l), Q],
          stateAttributesMapping: Up
        });
      }, "ComboboxTrigger"));
    }
  });
function ZD() {
  return bx.useContext(Iw);
}
function QD(e) {
  const {
      children: t,
      items: r
    } = e,
    o = bx.useMemo(() => ({
      items: r
    }), [r]);
  return k7(Iw.Provider, {
    value: o,
    children: t
  });
}
var Iw,
  JD = N({
    "GroupCollectionContext.mjs"() {
      "use client";

      Iw = bx.createContext(null), a(ZD, "useGroupCollectionContext"), a(QD, "GroupCollectionProvider");
    }
  });
function Tw(e) {
  const {
      children: t
    } = e,
    {
      filteredItems: r
    } = Gi(),
    o = ZD(),
    n = o ? o.items : r;
  return T7(I7.Fragment, {
    children: n.map(t)
  });
}
var e3 = N({
    "ComboboxCollection.mjs"() {
      "use client";

      rr(), JD(), a(Tw, "ComboboxCollection");
    }
  }),
  t3,
  iQ = N({
    "ComboboxList.mjs"() {
      "use client";

      $t(), ot(), rr(), kl(), e3(), Wb(), xn(), Ki(), t3 = _k.forwardRef(a(function (t, r) {
        var o;
        const {
            render: n,
            className: i,
            style: c,
            children: s,
            ...m
          } = t,
          l = nr(),
          u = Cl(),
          d = !!El(!0),
          {
            filteredItems: p,
            hasItems: h
          } = Gi(),
          f = l.useState("selectionMode"),
          g = l.useState("grid"),
          x = l.useState("readOnly"),
          v = l.useState("listProps"),
          w = l.useState("virtualized"),
          y = l.useState("forceMounted"),
          b = f === "multiple",
          C = p.length === 0,
          I = Fe(R => {
            l.set("positionerElement", R);
          }),
          E = Fe(R => {
            l.set("listElement", R);
          }),
          S = _k.useMemo(() => typeof s == "function" ? o || (o = Ok(Tw, {
            children: s
          })) : s, [s]),
          T = {
            empty: C
          },
          k = u.useState("floatingId"),
          A = et("div", t, {
            state: T,
            ref: [r, E, d ? null : I],
            props: [v, {
              children: S,
              tabIndex: -1,
              id: k,
              role: g ? "grid" : "listbox",
              "aria-multiselectable": b ? "true" : void 0,
              "aria-readonly": !g && x ? !0 : void 0,
              onKeyDown(R) {
                if (!(l.state.disabled || l.state.readOnly) && R.key === "Enter") {
                  const _ = l.state.activeIndex;
                  if (_ == null) return;
                  Jt(R), Ew(l, _, R.nativeEvent);
                }
              },
              onKeyDownCapture() {
                l.context.keyboardActiveRef.current = !0;
              },
              onPointerMoveCapture() {
                l.context.keyboardActiveRef.current = !1;
              }
            }, m]
          });
        if (w) return A;
        const M = h && !y ? void 0 : l.context.labelsRef;
        return Ok(Mp, {
          elementsRef: l.context.listRef,
          labelsRef: M,
          children: A
        });
      }, "ComboboxList"));
    }
  });
function r3(e) {
  const t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  let r = null;
  for (; t.nextNode();) {
    const o = t.currentNode;
    o.nodeValue !== "" && (r = o);
  }
  return r;
}
function Rw() {
  const e = Eo(),
    t = Dk.useRef(null);
  return Dk.useEffect(() => {
    if (Sr.os.ios) return;
    const r = t.current;
    if (r == null) return;
    const o = r3(r);
    if (o == null) return;
    const n = o.data,
      i = `${n}${o3}`;
    return o.nodeValue = i, e.start(n3, () => {
      o.nodeValue === i && (o.nodeValue = n);
    }), () => {
      e.clear(), o.nodeValue === i && (o.nodeValue = n);
    };
  }, [t, e]), t;
}
var o3,
  n3,
  a3 = N({
    "useInitialLiveRegionTextMutation.mjs"() {
      "use client";

      hn(), wa(), o3 = "\u2060", n3 = 200, a(r3, "findLastTextNode"), a(Rw, "useInitialLiveRegionTextMutation");
    }
  }),
  i3,
  cQ = N({
    "ComboboxStatus.mjs"() {
      "use client";

      ot(), a3(), i3 = R7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            children: c,
            ...s
          } = t,
          m = Rw();
        return et("div", t, {
          ref: [r, m],
          props: [{
            children: c,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": !0
          }, s]
        });
      }, "ComboboxStatus"));
    }
  });
function c3() {
  const e = Lk.useContext(Aw);
  if (e === void 0) throw new Error(zt(20));
  return e;
}
var Aw,
  s3 = N({
    "ComboboxPortalContext.mjs"() {
      "use client";

      ur(), Aw = Lk.createContext(void 0), a(c3, "useComboboxPortalContext");
    }
  }),
  m3,
  sQ = N({
    "ComboboxPortal.mjs"() {
      "use client";

      zo(), rr(), s3(), m3 = A7.forwardRef(a(function (t, r) {
        const {
            keepMounted: o = !1,
            ...n
          } = t,
          i = nr(),
          c = i.useState("mounted"),
          s = i.useState("forceMounted");
        return c || o || s ? Fk(Aw.Provider, {
          value: o,
          children: Fk(ap, {
            ref: r,
            ...n
          })
        }) : null;
      }, "ComboboxPortal"));
    }
  }),
  l3,
  u3,
  mQ = N({
    "ComboboxBackdrop.mjs"() {
      "use client";

      rr(), Lr(), dn(), ot(), l3 = {
        ...ga,
        ...jo
      }, u3 = P7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            ...c
          } = t,
          s = nr(),
          m = s.useState("open"),
          l = s.useState("mounted"),
          u = s.useState("transitionStatus");
        return et("div", t, {
          state: {
            open: m,
            transitionStatus: u
          },
          ref: r,
          stateAttributesMapping: l3,
          props: [{
            role: "presentation",
            hidden: !l,
            style: {
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, c]
        });
      }, "ComboboxBackdrop"));
    }
  }),
  d3,
  lQ = N({
    "ComboboxPositioner.mjs"() {
      "use client";

      bt(), $t(), Yv(), rr(), kl(), Ki(), ED(), s3(), os(), Xv(), kD(), TD(), d3 = N7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            anchor: i,
            positionMethod: c,
            side: s,
            align: m,
            sideOffset: l,
            alignOffset: u,
            collisionBoundary: d = "clipping-ancestors",
            collisionPadding: p,
            arrowPadding: h,
            sticky: f,
            disableAnchorTracking: g = !1,
            collisionAvoidance: x = dv,
            style: v,
            ...w
          } = t,
          y = nr(),
          b = Cl(),
          C = c3(),
          I = y.useState("modal"),
          E = y.useState("open"),
          S = y.useState("mounted"),
          T = y.useState("openMethod"),
          k = y.useState("positionerElement"),
          A = y.useState("triggerElement"),
          M = y.useState("inputElement"),
          R = y.useState("inputGroupElement"),
          _ = y.useState("inputInsidePopup"),
          B = y.useState("transitionStatus"),
          G = gs(),
          L = Xb({
            anchor: i ?? (_ ? A : R ?? M),
            floatingRootContext: b,
            positionMethod: c,
            mounted: S,
            side: s,
            sideOffset: l,
            align: m,
            alignOffset: u,
            arrowPadding: h,
            collisionBoundary: d,
            collisionPadding: p,
            sticky: f,
            disableAnchorTracking: g,
            keepMounted: C,
            collisionAvoidance: x,
            lazyFlip: !0
          });
        tw(E && I, T === "touch", k, A);
        const K = {
          open: E,
          side: L.side,
          align: L.align,
          anchorHidden: L.anchorHidden,
          empty: G
        };
        Oe(() => {
          y.set("popupSide", L.side);
        }, [y, L.side]);
        const V = Fe(ee => {
            y.set("positionerElement", ee);
          }),
          W = ew(t, K, {
            styles: L.positionerStyles,
            transitionStatus: B,
            props: w,
            refs: [r, V],
            hidden: !S,
            inert: !E
          });
        return _7(ww.Provider, {
          value: L,
          children: [S && I && M7(yp, {
            inert: wp(!E),
            cutout: R ?? M ?? A
          }), W]
        });
      }, "ComboboxPositioner"));
    }
  }),
  p3,
  f3,
  uQ = N({
    "ComboboxPopup.mjs"() {
      "use client";

      bt(), zo(), ot(), rr(), Lr(), kl(), gn(), dn(), xn(), Jb(), WD(), Fp(), Ki(), p3 = {
        ...ga,
        ...jo
      }, f3 = Vk.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            initialFocus: c,
            finalFocus: s,
            ...m
          } = t,
          l = nr(),
          u = El(),
          d = Cl(),
          p = l.useState("mounted"),
          h = l.useState("open"),
          f = l.useState("openMethod"),
          g = l.useState("popupProps"),
          x = l.useState("transitionStatus"),
          v = l.useState("inputInsidePopup"),
          w = l.useState("inputElement"),
          y = l.useState("modal"),
          b = l.useState("id"),
          C = gs(),
          I = m.id ?? (v ? lw(b) : void 0);
        Oe(() => (l.set("popupId", l.context.popupRef.current?.id || I), () => {
          l.set("popupId", void 0);
        }), [l, I]), Ho({
          open: h,
          ref: l.context.popupRef,
          onComplete() {
            h && l.context.onOpenChangeComplete(!0);
          }
        });
        const E = {
            open: h,
            side: u.side,
            align: u.align,
            anchorHidden: u.anchorHidden,
            transitionStatus: x,
            empty: C
          },
          S = et("div", t, {
            state: E,
            ref: [r, l.context.popupRef],
            props: [g, {
              id: I,
              role: v ? "dialog" : "presentation",
              onFocus(R) {
                const _ = Fr(R.nativeEvent);
                f !== "touch" && (tt(l.state.listElement, _) || _ === R.currentTarget) && l.context.inputRef.current?.focus();
              }
            }, _p(x), m],
            stateAttributesMapping: p3
          }),
          k = c === void 0 ? v ? R => R === "touch" ? l.context.popupRef.current : w : !1 : c;
        let A;
        s != null ? A = s : A = v ? void 0 : !1;
        const M = !v || y;
        return Bk(sp, {
          context: d,
          disabled: !p,
          modal: M,
          openInteractionType: f,
          initialFocus: k,
          returnFocus: A,
          getInsideElements: a(() => [l.context.startDismissRef.current, l.context.endDismissRef.current], "getInsideElements"),
          children: O7(Vk.Fragment, {
            children: [S, M && Bk(yw, {
              ref: l.context.endDismissRef
            })]
          })
        });
      }, "ComboboxPopup"));
    }
  }),
  h3,
  dQ = N({
    "ComboboxArrow.mjs"() {
      "use client";

      kl(), rr(), ot(), Lr(), h3 = D7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            ...c
          } = t,
          s = nr(),
          {
            arrowRef: m,
            side: l,
            align: u,
            arrowUncentered: d,
            arrowStyles: p
          } = El(),
          f = {
            open: s.useState("open"),
            side: l,
            align: u,
            uncentered: d
          };
        return et("div", t, {
          ref: [m, r],
          stateAttributesMapping: ga,
          state: f,
          props: {
            style: p,
            "aria-hidden": !0,
            ...c
          }
        });
      }, "ComboboxArrow"));
    }
  }),
  x3,
  pQ = N({
    "ComboboxIcon.mjs"() {
      "use client";

      ot(), x3 = L7.forwardRef(a(function (t, r) {
        const {
          render: o,
          className: n,
          style: i,
          ...c
        } = t;
        return et("span", t, {
          ref: r,
          props: [{
            "aria-hidden": !0,
            children: "\u25BC"
          }, c]
        });
      }, "ComboboxIcon"));
    }
  });
function g3() {
  const e = Uk.useContext(Pw);
  if (e === void 0) throw new Error(zt(18));
  return e;
}
var Pw,
  v3 = N({
    "ComboboxGroupContext.mjs"() {
      "use client";

      ur(), Pw = Uk.createContext(void 0), a(g3, "useComboboxGroupContext");
    }
  }),
  b3,
  fQ = N({
    "ComboboxGroup.mjs"() {
      "use client";

      ot(), v3(), JD(), rr(), b3 = wx.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            items: c,
            ...s
          } = t,
          l = nr().useState("grid"),
          [u, d] = wx.useState(),
          p = wx.useMemo(() => ({
            labelId: u,
            setLabelId: d,
            items: c
          }), [u, d, c]),
          h = et("div", t, {
            ref: r,
            props: [{
              role: l ? "rowgroup" : "group",
              "aria-labelledby": u
            }, s]
          }),
          f = jk(Pw.Provider, {
            value: p,
            children: h
          });
        return c ? jk(QD, {
          items: c,
          children: f
        }) : f;
      }, "ComboboxGroup"));
    }
  }),
  w3,
  hQ = N({
    "ComboboxGroupLabel.mjs"() {
      "use client";

      bt(), Kn(), v3(), ot(), w3 = F7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            id: c,
            ...s
          } = t,
          {
            setLabelId: m
          } = g3(),
          l = fn(c);
        return Oe(() => (m(l), () => {
          m(d => d === l ? void 0 : d);
        }), [l, m]), et("div", t, {
          ref: r,
          props: [{
            id: l,
            "aria-hidden": !0
          }, s]
        });
      }, "ComboboxGroupLabel"));
    }
  });
function Nw() {
  const e = Hk.useContext(Mw);
  if (!e) throw new Error(zt(19));
  return e;
}
var Mw,
  y3 = N({
    "ComboboxItemContext.mjs"() {
      "use client";

      ur(), Mw = Hk.createContext(void 0), a(Nw, "useComboboxItemContext");
    }
  });
function S3() {
  return zk.useContext(_w);
}
var _w,
  C3 = N({
    "ComboboxRowContext.mjs"() {
      "use client";

      _w = zk.createContext(!1), a(S3, "useComboboxRowContext");
    }
  });
function Ow(e) {
  const {
      componentProps: t,
      forwardedRef: r,
      virtualized: o,
      indexFromFilter: n
    } = e,
    {
      render: i,
      className: c,
      style: s,
      value: m = null,
      index: l,
      disabled: u = !1,
      nativeButton: d = !1,
      ...p
    } = t,
    h = lm.useRef(null),
    f = Op({
      guess: !0,
      index: l,
      textRef: h
    }),
    g = nr(),
    x = S3(),
    v = MD(),
    w = g.useState("selectionMode"),
    y = g.useState("disabled"),
    b = g.useState("readOnly"),
    C = g.useState("isItemEqualToValue"),
    I = y || u,
    E = w !== "none",
    S = l ?? n ?? f.index,
    T = S !== -1,
    k = g.useState("id"),
    A = g.useState("isActive", S),
    M = g.useState("isSelected", m),
    R = g.useState("itemProps"),
    _ = lm.useRef(null),
    B = k != null && T ? `${k}-${S}` : void 0,
    G = M && E;
  Oe(() => {
    if (!(T && (o || l != null))) return;
    const ne = g.context.listRef.current;
    return ne[S] = _.current, () => {
      delete ne[S];
    };
  }, [T, o, S, l, g]), Oe(() => {
    if (!T || v) return;
    const z = g.context.valuesRef.current;
    return z[S] = m, () => {
      delete z[S];
    };
  }, [T, v, S, m, g]), Oe(() => {
    if (!T || v) return;
    const z = g.state.selectedValue;
    let ne = g.state.selectedIndex;
    g.state.selectionMode === "multiple" && Array.isArray(z) ? ne = Db(S, m, g.context.valuesRef.current, z, C, ne) : Ro(m, z, C) && (ne = S), g.set("selectedIndex", ne);
  }, [T, v, g, S, m, C]);
  const {
      getButtonProps: j,
      buttonRef: L
    } = pn({
      disabled: I,
      focusableWhenDisabled: !0,
      native: d,
      composite: !0
    }),
    K = {
      disabled: I,
      selected: G,
      highlighted: A
    };
  function V(z) {
    function ne() {
      g.context.handleSelection(z, m);
    }
    a(ne, "selectItem"), g.state.submitOnItemClick ? (V7.flushSync(ne), g.context.requestSubmit()) : ne();
  }
  a(V, "commitSelection");
  const W = {
      id: B,
      role: x ? "gridcell" : "option",
      "aria-selected": E ? G : void 0,
      tabIndex: void 0,
      onPointerDownCapture(z) {
        z.isPrimary && (g.context.pointerDownItemRef.current = z.currentTarget), z.preventDefault();
      },
      onMouseDown(z) {
        z.preventDefault();
      },
      onClick(z) {
        I || b || V(z.nativeEvent);
      },
      onMouseUp(z) {
        const ne = g.context.pointerDownItemRef.current === z.currentTarget;
        g.context.pointerDownItemRef.current = null, !(I || b || z.button !== 0 || ne || !A) && V(z.nativeEvent);
      }
    },
    ee = et("div", t, {
      ref: [L, r, f.ref, _],
      state: K,
      props: [R, W, p, j]
    }),
    Z = lm.useMemo(() => ({
      selected: G,
      textRef: h
    }), [G, h]);
  return _u(Mw.Provider, {
    value: Z,
    children: ee
  });
}
function E3(e) {
  const {
      componentProps: t,
      forwardedRef: r
    } = e,
    n = nr().useState("isItemEqualToValue"),
    {
      flatFilteredValues: i
    } = Gi(),
    c = t.value ?? null,
    s = ni(i, c, n);
  return _u(Ow, {
    componentProps: t,
    forwardedRef: r,
    virtualized: !0,
    indexFromFilter: s
  });
}
var k3,
  xQ = N({
    "ComboboxItem.mjs"() {
      "use client";

      bt(), rr(), rw(), ot(), y3(), qa(), C3(), Ia(), a(Ow, "ComboboxItemInner"), a(E3, "ComboboxItemVirtualizedIndex"), k3 = lm.memo(lm.forwardRef(a(function (t, r) {
        const n = nr().useState("virtualized");
        return n && t.index == null ? _u(E3, {
          componentProps: t,
          forwardedRef: r
        }) : _u(Ow, {
          componentProps: t,
          forwardedRef: r,
          virtualized: n,
          indexFromFilter: void 0
        });
      }, "ComboboxItem")));
    }
  }),
  I3,
  T3,
  gQ = N({
    "ComboboxItemIndicator.mjs"() {
      "use client";

      y3(), ri(), gn(), ot(), dn(), I3 = Ou.forwardRef(a(function (t, r) {
        const {
          selected: o
        } = Nw();
        return t.keepMounted || o ? B7(T3, {
          ...t,
          ref: r
        }) : null;
      }, "ComboboxItemIndicator")), T3 = Ou.memo(Ou.forwardRef((e, t) => {
        const {
            render: r,
            className: o,
            style: n,
            keepMounted: i,
            ...c
          } = e,
          {
            selected: s
          } = Nw(),
          m = Ou.useRef(null),
          {
            transitionStatus: l,
            setMounted: u
          } = ka(s),
          p = et("span", e, {
            ref: [t, m],
            state: {
              selected: s,
              transitionStatus: l
            },
            props: [{
              "aria-hidden": !0,
              children: "\u2714\uFE0F"
            }, c],
            stateAttributesMapping: jo
          });
        return Ho({
          batch: !0,
          enabled: !s,
          open: s,
          ref: m,
          onComplete() {
            s || u(!1);
          }
        }), p;
      }));
    }
  }),
  R3,
  vQ = N({
    "ComboboxChips.mjs"() {
      "use client";

      yr(), ot(), bw(), Wb(), rr(), YD(), R3 = Du.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            ...c
          } = t,
          s = nr(),
          m = s.useState("open"),
          l = s.useState("hasSelectionChips"),
          [u, d] = Du.useState(void 0);
        m && u !== void 0 && d(void 0);
        const p = Du.useRef([]),
          h = et("div", t, {
            ref: [r, s.context.chipsContainerRef],
            props: [l ? {
              role: "toolbar"
            } : Wt, {
              onMouseDown(g) {
                kw(g, s, s.state.disabled);
              }
            }, c]
          }),
          f = Du.useMemo(() => ({
            highlightedChipIndex: u,
            setHighlightedChipIndex: d,
            chipsRef: p
          }), [u, d, p]);
        return Gk(vw.Provider, {
          value: f,
          children: Gk(Mp, {
            elementsRef: p,
            children: h
          })
        });
      }, "ComboboxChips"));
    }
  });
function A3() {
  const e = Kk.useContext(Dw);
  if (!e) throw new Error(zt(17));
  return e;
}
var Dw,
  P3 = N({
    "ComboboxChipContext.mjs"() {
      "use client";

      ur(), Dw = Kk.createContext(void 0), a(A3, "useComboboxChipContext");
    }
  }),
  N3,
  bQ = N({
    "ComboboxChip.mjs"() {
      "use client";

      ot(), bw(), rr(), rw(), P3(), xn(), Xt(), Yt(), Sl(), Ki(), N3 = Wk.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            ...c
          } = t,
          s = nr(),
          {
            setHighlightedChipIndex: m,
            chipsRef: l
          } = gw(),
          u = xs(),
          d = s.useState("disabled"),
          p = s.useState("readOnly"),
          h = s.useState("selectedValue"),
          {
            ref: f,
            index: g
          } = Op();
        function x(b) {
          let C = g;
          const [I, E] = Sw(u);
          return b.key === I ? (b.preventDefault(), g > 0 ? C = g - 1 : C = void 0) : b.key === E ? (b.preventDefault(), g < l.current.length - 1 ? C = g + 1 : C = void 0) : b.key === "Backspace" || b.key === "Delete" ? (C = Cw(g, h.length), Jt(b), s.context.setIndices({
            activeIndex: null,
            selectedIndex: null,
            type: Ee.keyboard
          }), s.context.setSelectedValue(h.filter((S, T) => T !== g), We(Ee.none, b.nativeEvent))) : b.key === "Enter" || b.key === " " ? (Jt(b), C = void 0) : b.key === "ArrowDown" || b.key === "ArrowUp" ? (Jt(b), s.context.setOpen(!0, We(Ee.listNavigation, b.nativeEvent)), C = void 0) : b.key.length === 1 && !b.ctrlKey && !b.metaKey && !b.altKey && (C = void 0), C;
        }
        a(x, "handleKeyDown");
        const w = et("div", t, {
            ref: [r, f],
            state: {
              disabled: d
            },
            props: [{
              tabIndex: -1,
              "aria-disabled": d || void 0,
              "aria-readonly": p || void 0,
              onKeyDown(b) {
                if (d || p) return;
                const C = x(b);
                U7.flushSync(() => {
                  m(C);
                }), C === void 0 ? s.context.inputRef.current?.focus() : l.current[C]?.focus();
              }
            }, c]
          }),
          y = Wk.useMemo(() => ({
            index: g
          }), [g]);
        return j7(Dw.Provider, {
          value: y,
          children: w
        });
      }, "ComboboxChip"));
    }
  }),
  M3,
  wQ = N({
    "ComboboxChipRemove.mjs"() {
      "use client";

      ot(), rr(), P3(), qa(), xn(), Xt(), Yt(), Ia(), M3 = H7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            disabled: i = !1,
            nativeButton: c = !0,
            style: s,
            ...m
          } = t,
          l = nr(),
          {
            index: u
          } = A3(),
          d = l.useState("disabled"),
          p = l.useState("readOnly"),
          h = l.useState("selectedValue"),
          f = l.useState("isItemEqualToValue"),
          g = d || i,
          {
            buttonRef: x,
            getButtonProps: v
          } = pn({
            native: c,
            disabled: g || p,
            focusableWhenDisabled: !0
          }),
          w = {
            disabled: g
          };
        function y(I) {
          const E = l.state.activeIndex;
          if (E == null) return;
          const S = ni(l.context.valuesRef.current, I, f);
          S !== -1 && E === S && l.context.setIndices({
            activeIndex: null,
            type: l.context.keyboardActiveRef.current ? Ee.keyboard : Ee.pointer
          });
        }
        a(y, "clearActiveIndexForRemovedItem");
        function b(I) {
          const E = We(Ee.chipRemovePress, I.nativeEvent),
            S = h[u];
          return y(S), l.context.setSelectedValue(h.filter((T, k) => k !== u), E), l.context.inputRef.current?.focus(), E;
        }
        return a(b, "removeChip"), et("button", t, {
          ref: [r, x],
          state: w,
          props: [{
            tabIndex: -1,
            onMouseDown(I) {
              I.preventDefault();
            },
            onClick(I) {
              b(I).isPropagationAllowed || I.stopPropagation();
            },
            onKeyDown(I) {
              (I.key === "Enter" || I.key === " ") && (b(I).isPropagationAllowed || Jt(I));
            }
          }, m, v]
        });
      }, "ComboboxChipRemove"));
    }
  }),
  _3,
  yQ = N({
    "ComboboxRow.mjs"() {
      "use client";

      ot(), C3(), _3 = z7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            ...c
          } = t,
          s = et("div", t, {
            ref: r,
            props: [{
              role: "row"
            }, c]
          });
        return G7(_w.Provider, {
          value: !0,
          children: s
        });
      }, "ComboboxRow"));
    }
  }),
  O3,
  SQ = N({
    "ComboboxEmpty.mjs"() {
      "use client";

      ot(), rr(), a3(), O3 = K7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            children: c,
            ...s
          } = t,
          {
            filteredItems: m
          } = Gi(),
          l = nr(),
          u = Rw(),
          d = m.length === 0 ? c : null;
        return et("div", t, {
          ref: [r, l.context.emptyRef, u],
          props: [{
            children: d,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": !0
          }, s]
        });
      }, "ComboboxEmpty"));
    }
  }),
  D3,
  L3,
  CQ = N({
    "ComboboxClear.mjs"() {
      "use client";

      rr(), ot(), qa(), vn(), ri(), dn(), gn(), Xt(), Yt(), Lr(), D3 = {
        ...jo,
        ...Ad
      }, L3 = W7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            disabled: i = !1,
            nativeButton: c = !0,
            keepMounted: s = !1,
            style: m,
            ...l
          } = t,
          {
            disabled: u
          } = Go(),
          d = nr(),
          p = d.useState("selectionMode"),
          h = d.useState("disabled"),
          f = d.useState("readOnly"),
          g = d.useState("open"),
          x = d.useState("selectedValue"),
          v = d.useState("hasSelectionChips"),
          w = Lp();
        let y = !1;
        p === "none" ? y = w !== "" : p === "single" ? y = x != null : y = v;
        const b = u || h || i,
          {
            buttonRef: C,
            getButtonProps: I
          } = pn({
            native: c,
            disabled: b
          }),
          {
            mounted: E,
            transitionStatus: S,
            setMounted: T
          } = ka(y),
          k = {
            disabled: b,
            visible: y,
            open: g,
            transitionStatus: S
          };
        Ho({
          open: y,
          ref: d.context.clearRef,
          onComplete() {
            y || T(!1);
          }
        });
        const A = et("button", t, {
          state: k,
          ref: [r, C, d.context.clearRef],
          props: [{
            tabIndex: -1,
            children: "x",
            onMouseDown(R) {
              R.preventDefault();
            },
            onClick(R) {
              if (b || f) return;
              const _ = d.context.keyboardActiveRef.current ? Ee.keyboard : Ee.pointer;
              d.context.setInputValue("", We(Ee.clearPress, R.nativeEvent)), p !== "none" ? (d.context.setSelectedValue(Array.isArray(x) ? [] : null, We(Ee.clearPress, R.nativeEvent)), d.context.setIndices({
                activeIndex: null,
                selectedIndex: null,
                type: _
              })) : d.context.setIndices({
                activeIndex: null,
                type: _
              }), d.context.inputRef.current?.focus();
            }
          }, l, I],
          stateAttributesMapping: D3
        });
        return s || E ? A : null;
      }, "ComboboxClear"));
    }
  }),
  F3,
  EQ = N({
    "ComboboxSeparator.mjs"() {
      "use client";

      RD(), F3 = ow;
    }
  });
function V3() {
  return Gi().filteredItems;
}
var kQ = N({
  "useFilteredItems.mjs"() {
    rr(), a(V3, "useFilteredItems");
  }
});
function B3(e, t) {
  const {
    getValue: r,
    getLabel: o
  } = t;
  let n = null;
  function i() {
    if (n === null) {
      const s = new Map(),
        m = e ? hs(e) : zn;
      for (const l of m) {
        if (l == null) continue;
        const u = r(l);
        s.has(u) || s.set(u, l);
      }
      n = s;
    }
    return n;
  }
  a(i, "ensureDerived");
  function c(s) {
    return s == null ? s : r(s);
  }
  return a(c, "value"), {
    data: e,
    value: c,
    hasValue(s, m) {
      return Bp(i(), s, m) !== void 0;
    },
    itemLabel: o,
    label(s, m, l) {
      const u = Bp(i(), s, m);
      return u !== void 0 ? o(u) : bn(s, l);
    }
  };
}
var IQ = N({
    "createItems.mjs"() {
      yr(), Ta(), BD(), a(B3, "createComboboxItems");
    }
  }),
  Lt = {};
Yr(Lt, {
  Arrow: () => h3,
  Backdrop: () => u3,
  Chip: () => N3,
  ChipRemove: () => M3,
  Chips: () => R3,
  Clear: () => L3,
  Collection: () => Tw,
  Empty: () => O3,
  Group: () => b3,
  GroupLabel: () => w3,
  Icon: () => x3,
  Input: () => $D,
  InputGroup: () => XD,
  Item: () => k3,
  ItemIndicator: () => I3,
  Label: () => HD,
  List: () => t3,
  Popup: () => f3,
  Portal: () => m3,
  Positioner: () => d3,
  Root: () => jD,
  Row: () => _3,
  Separator: () => F3,
  Status: () => i3,
  Trigger: () => qD,
  Value: () => zD,
  createItems: () => B3,
  useFilter: () => DD,
  useFilteredItems: () => V3
});