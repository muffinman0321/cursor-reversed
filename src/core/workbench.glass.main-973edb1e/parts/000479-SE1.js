function SE1(t) {
  const {
      id: e,
      value: n,
      defaultValue: i = null,
      onValueChange: r,
      open: s,
      defaultOpen: o = !1,
      onOpenChange: a,
      name: l,
      form: c,
      autoComplete: u,
      disabled: d = !1,
      readOnly: h = !1,
      required: p = !1,
      modal: f = !0,
      actionsRef: g,
      inputRef: _,
      onOpenChangeComplete: b,
      items: y,
      multiple: S = !1,
      itemToStringLabel: k,
      itemToStringValue: w,
      isItemEqualToValue: T = Fhi,
      highlightItemOnHover: I = !0,
      children: A
    } = t,
    {
      clearErrors: P
    } = c_e(),
    {
      setDirty: M,
      setTouched: N,
      setFocused: O,
      validityData: U,
      setFilled: j,
      name: $,
      disabled: H,
      validation: W,
      validationMode: z
    } = Qj(),
    K = Q6e({
      id: e
    }),
    G = H || d,
    Y = $ ?? l,
    [Q, X] = fne({
      controlled: n,
      default: S ? i ?? Dz : i,
      name: "Select",
      state: "value"
    }),
    [ee, te] = fne({
      controlled: s,
      default: o,
      name: "Select",
      state: "open"
    }),
    ie = jz.useRef([]),
    re = jz.useRef([]),
    se = jz.useRef(null),
    oe = jz.useRef(null),
    le = jz.useRef(0),
    ce = jz.useRef(null),
    ae = jz.useRef([]),
    de = jz.useRef(!1),
    ue = jz.useRef(null),
    pe = jz.useRef(null),
    me = jz.useRef({
      allowSelectedMouseUp: !1,
      allowUnselectedMouseUp: !1,
      dragY: 0
    }),
    fe = jz.useRef(!1),
    be = jz.useRef(Q),
    {
      mounted: ge,
      setMounted: _e,
      transitionStatus: Ee
    } = VRe(ee),
    {
      openMethod: ye,
      triggerProps: Te
    } = Hla(ee),
    Ce = pB(() => new ZHe({
      id: K,
      labelId: void 0,
      modal: f,
      multiple: S,
      itemToStringLabel: k,
      itemToStringValue: w,
      isItemEqualToValue: T,
      value: Q,
      open: ee,
      mounted: ge,
      transitionStatus: Ee,
      items: y,
      forceMount: !1,
      openMethod: null,
      activeIndex: null,
      selectedIndex: null,
      popupProps: SA,
      triggerProps: SA,
      triggerElement: null,
      positionerElement: null,
      listElement: null,
      popupSide: null,
      scrollUpArrowVisible: !1,
      scrollDownArrowVisible: !1,
      hasScrollArrows: !1
    }, {
      setValue: eC,
      setOpen: eC,
      handleScrollArrowVisibility: eC,
      onOpenChangeComplete: eC,
      listRef: ie,
      popupRef: se,
      scrollHandlerRef: oe,
      scrollArrowsMountedCountRef: le,
      valueRef: ce,
      valuesRef: ae,
      labelsRef: re,
      typingRef: de,
      selectionRef: me,
      firstItemTextRef: ue,
      selectedItemTextRef: pe,
      alignItemWithTriggerActiveRef: fe,
      initialValueRef: be
    }, KTh)).current,
    De = Ce.useState("activeIndex"),
    Re = Ce.useState("selectedIndex"),
    Me = Ce.useState("triggerElement"),
    Fe = Ce.useState("positionerElement"),
    we = zC1(ye),
    $e = ye ?? we,
    Le = jz.useMemo(() => S ? "" : i5e(Q, w), [S, Q, w]),
    qe = jz.useMemo(() => S && Array.isArray(Q) ? Q.map(mt => i5e(mt, w)) : i5e(Q, w), [S, Q, w]),
    Ue = j6(Me),
    Pe = Uc(() => qe);
  Bit(Ue, K, Q, Pe, !G, l);
  const Oe = S ? Array.isArray(Q) && Q.length > 0 : Q != null && Le !== "";
  Ru(() => {
    j(Oe);
  }, [Oe, j]), Ru(function () {
    const bt = Ohi(ae.current, Q, T, S);
    bt === null && (pe.current = null), !ee && Ce.set("selectedIndex", bt);
  }, [S, ee, Q, T, Ce]), The(Q, () => {
    P(Y), M(HTh(Q, U.initialValue, T)), W.change(Q);
  });
  const Je = Uc((mt, bt) => {
      a?.(mt, bt), !bt.isCanceled && (te(mt), !mt && (bt.reason === iWe || bt.reason === g1n) && (N(!0), O(!1), z === "onBlur" && W.commit(Q)));
    }),
    it = Uc(() => {
      _e(!1), Ce.update({
        activeIndex: null,
        openMethod: null,
        scrollUpArrowVisible: !1,
        scrollDownArrowVisible: !1
      }), b?.(!1);
    });
  OZ({
    enabled: !g,
    open: ee,
    ref: se,
    onComplete() {
      ee || it();
    }
  }), jz.useImperativeHandle(g, () => ({
    unmount: it
  }), [it]);
  const rt = Uc((mt, bt) => {
      r?.(mt, bt), !bt.isCanceled && X(mt);
    }),
    Ke = Uc(mt => {
      const bt = XTh(mt.scrollHeight, mt.clientHeight),
        It = bE1(mt.scrollTop, bt),
        Et = It > 0,
        Tt = It < bt;
      Ce.set("scrollUpArrowVisible", Et), Ce.set("scrollDownArrowVisible", Tt);
    }),
    nt = ETh({
      open: ee,
      onOpenChange: Je,
      elements: {
        reference: Me,
        floating: Fe
      }
    }),
    ze = YUt(nt, {
      enabled: !G,
      event: "mousedown"
    }),
    ct = QUt(nt),
    ht = Ala(nt, {
      enabled: !G,
      listRef: ie,
      activeIndex: De,
      selectedIndex: Re,
      disabledIndices: Dz,
      onNavigate(mt) {
        mt === null && !ee || Ce.set("activeIndex", mt);
      },
      focusItemOnHover: I
    }),
    xe = Pla(nt, {
      enabled: !G && (ee || !h && !S),
      listRef: re,
      activeIndex: De,
      selectedIndex: Re,
      disabledIndices: mt => Baa(ie.current[mt]),
      onMatch(mt) {
        ee ? Ce.set("activeIndex", mt) : rt(ae.current[mt], fp(ZN));
      },
      onTyping(mt) {
        de.current = mt;
      }
    }),
    lt = jz.useMemo(() => zj(xe.reference, ht.reference, ct.reference, ze.reference, Te), [ze.reference, xe.reference, ht.reference, ct.reference, Te]),
    He = jz.useMemo(() => zj(YSt, xe.floating, ht.floating, ct.floating), [xe.floating, ht.floating, ct.floating]),
    Ne = ht.item ?? SA;
  Ce.useContextCallback("setValue", rt), Ce.useContextCallback("setOpen", Je), Ce.useContextCallback("handleScrollArrowVisibility", Ke), Ce.useContextCallback("onOpenChangeComplete", b), Pwh(() => {
    Ce.update({
      popupProps: He,
      triggerProps: lt
    });
  }), Ce.useSyncedValues({
    id: K,
    modal: f,
    multiple: S,
    value: Q,
    open: ee,
    mounted: ge,
    transitionStatus: Ee,
    popupProps: He,
    triggerProps: lt,
    items: y,
    itemToStringLabel: k,
    itemToStringValue: w,
    isItemEqualToValue: T,
    openMethod: $e
  });
  const tt = jz.useMemo(() => ({
      disabled: G,
      readOnly: h,
      required: p,
      multiple: S,
      highlightItemOnHover: I,
      itemProps: Ne
    }), [G, h, p, S, I, Ne]),
    ot = Ioe(_, W.inputRef),
    gt = S ? void 0 : Y,
    pt = jz.useMemo(() => !S || !Array.isArray(Q) || !Y ? null : Q.map(mt => {
      const bt = i5e(mt, w);
      return pLr("input", {
        type: "hidden",
        form: c,
        name: Y,
        value: bt,
        disabled: G
      }, bt);
    }), [S, Q, c, Y, w, G]);
  return yE1(oLr.Provider, {
    value: Ce,
    children: [pLr(aLr.Provider, {
      value: tt,
      children: pLr(lLr.Provider, {
        value: nt,
        children: A
      })
    }), pLr("input", {
      ...W.getValidationProps(G, {
        onFocus() {
          Ce.state.triggerElement?.focus({
            focusVisible: !0
          });
        },
        onChange(mt) {
          if (mt.nativeEvent.defaultPrevented || G || h) return;
          const bt = mt.currentTarget.value,
            It = fp(ZN, mt.nativeEvent);
          function Et() {
            if (S) return;
            const Tt = bt.toLowerCase();
            let Gt = ae.current.findIndex(Ft => i5e(Ft, w).toLowerCase() === Tt || jit(Ft, k).toLowerCase() === Tt);
            Gt === -1 && (Gt = ae.current.findIndex((Ft, Wt) => {
              const nn = re.current[Wt];
              return nn != null && nn.toLowerCase() === Tt;
            }));
            const jt = ae.current[Gt];
            jt != null && rt(jt, It);
          }
          Ce.set("forceMount", !0), queueMicrotask(Et);
        }
      }),
      id: K && gt == null ? `${K}-hidden-input` : void 0,
      form: c,
      name: gt,
      autoComplete: u,
      value: Le,
      disabled: G,
      required: p && !(S && Oe),
      readOnly: h,
      ref: ot,
      style: Y ? zSt : J6e,
      tabIndex: -1,
      "aria-hidden": !0,
      suppressHydrationWarning: !0
    }), pt]
  });
}
var kE1 = L({
  "SelectRoot.js"() {
    E(), QHe(), e_e(), $Y(), Mwh(), VC1(), Uaa(), r_e(), Kv(), L1(), e5e(), kE(), aWe(), W8(), Uit(), Z6e(), KRe(), fE1(), WS(), FZ(), u_e(), tjt(), XSt(), lWe(), Bhi(), QTh(), Ait(), Kb(), ITh(), XUt(), ZUt(), Rla(), Mla(), xoe(), Xj();
  }
});
function wE1(t) {
  return t == null ? void 0 : `${t}-label`;
}
function Wla(t, e) {
  return t ?? e;
}
var Gla = L({
  "resolveAriaLabelledBy.js"() {
    "use client";

    E();
  }
});
function qla(t, e) {
  const n = CE1(e);
  return t.clientX >= n.left - Uhi && t.clientX <= n.right + Uhi && t.clientY >= n.top - Uhi && t.clientY <= n.bottom + Uhi;
}
function CE1(t) {
  const e = t.getBoundingClientRect(),
    n = _P(t);
  if (Y3r) return e;
  const i = n.getComputedStyle(t, "::before"),
    r = n.getComputedStyle(t, "::after");
  if (!(i.content !== "none" || r.content !== "none")) return e;
  const o = parseFloat(i.width) || 0,
    a = parseFloat(i.height) || 0,
    l = parseFloat(r.width) || 0,
    c = parseFloat(r.height) || 0,
    u = Math.max(e.width, o, l),
    d = Math.max(e.height, a, c),
    h = u - e.width,
    p = d - e.height;
  return {
    left: e.left - h / 2,
    right: e.right + h / 2,
    top: e.top - p / 2,
    bottom: e.bottom + p / 2
  };
}
var Uhi,
  zla = L({
    "getPseudoElementBounds.js"() {
      E(), tC(), vaa(), Uhi = 5;
    }
  }),
  ZTh,
  TE1 = L({
    "SelectTriggerDataAttributes.js"() {
      E(), ZTh = "data-popup-side";
    }
  });
import * as Vla from "./react-runtime/react/esm-index-production.js";
var JTh,
  eEh,
  Kla,
  EE1 = L({
    "SelectTrigger.js"() {
      E(), H8(), fB(), e5e(), aWe(), W8(), Bz(), OW(), BZ(), Nm(), zla(), WS(), Z6e(), Gla(), TE1(), Lz(), xoe(), fM(), Kb(), KHe(), JTh = 400, eEh = {
        ...UUt,
        ...Uoe,
        popupSide: t => t ? {
          [ZTh]: t
        } : null,
        value: () => null
      }, Kla = Vla.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            id: s,
            disabled: o = !1,
            nativeButton: a = !0,
            style: l,
            ...c
          } = e,
          {
            setTouched: u,
            setFocused: d,
            validationMode: h,
            validation: p,
            state: f,
            disabled: g
          } = Qj(),
          {
            labelId: _
          } = Fz(),
          b = Fit(),
          {
            readOnly: y,
            required: S,
            disabled: k
          } = sLr(),
          w = g || k || o,
          T = b.useState("open"),
          I = b.useState("mounted"),
          A = b.useState("value"),
          P = b.useState("triggerProps"),
          M = b.useState("positionerElement"),
          N = b.useState("listElement"),
          O = b.useState("popupSide"),
          U = b.useState("id"),
          j = b.useState("labelId"),
          $ = b.useState("hasSelectedValue"),
          H = I && M ? O : null,
          W = s ?? U,
          z = Wla(_, j);
        Q6e({
          id: s
        });
        const K = j6(M),
          G = Vla.useRef(null),
          {
            getButtonProps: Y,
            buttonRef: Q
          } = Nz({
            disabled: w,
            native: a
          }),
          X = b.useStateSetter("triggerElement"),
          ee = $6(),
          te = $6(),
          ie = $6();
        Vla.useEffect(() => {
          if (T) return ie.start(JTh, () => {
            b.context.selectionRef.current.allowUnselectedMouseUp = !0, b.context.selectionRef.current.allowSelectedMouseUp = !0;
          }), () => {
            ie.clear();
          };
          b.context.selectionRef.current = {
            allowSelectedMouseUp: !1,
            allowUnselectedMouseUp: !1,
            dragY: 0
          }, te.clear();
        }, [T, b, te, ie]);
        const re = zj(P, {
            id: W,
            role: "combobox",
            "aria-expanded": T,
            "aria-haspopup": "listbox",
            "aria-controls": T ? N?.id ?? iNr(M)?.id : void 0,
            "aria-labelledby": z,
            "aria-readonly": y || void 0,
            "aria-required": S || void 0,
            tabIndex: w ? -1 : 0,
            onFocus(le) {
              d(!0), T && b.context.alignItemWithTriggerActiveRef.current && b.context.setOpen(!1, fp(ZN, le.nativeEvent)), ee.start(0, () => {
                b.set("forceMount", !0);
              });
            },
            onBlur(le) {
              lg(M, le.relatedTarget) || (u(!0), d(!1), h === "onBlur" && p.commit(A));
            },
            onMouseDown(le) {
              if (T) return;
              const ce = e0(le.currentTarget);
              function ae(de) {
                if (!G.current) return;
                const ue = de.target;
                lg(G.current, ue) || lg(K.current, ue) || qla(de, G.current) || b.context.setOpen(!1, fp(nhi, de));
              }
              te.start(0, () => {
                ce.addEventListener("mouseup", ae, {
                  once: !0
                });
              });
            }
          }, c, Y),
          se = p.getValidationProps(w, re);
        se.role = "combobox";
        const oe = {
          ...f,
          open: T,
          disabled: w,
          value: A,
          readOnly: y,
          popupSide: H,
          placeholder: !$
        };
        return Dm("button", e, {
          ref: [n, G, Q, X],
          state: oe,
          stateAttributesMapping: eEh,
          props: se
        });
      }), process.env.NODE_ENV !== "production" && (Kla.displayName = "SelectTrigger");
    }
  });
import * as IE1 from "./react-runtime/react/esm-index-production.js";
var tEh,
  Yla,
  xE1 = L({
    "SelectValue.js"() {
      E(), Nm(), aWe(), tjt(), tEh = {
        value: () => null
      }, Yla = IE1.forwardRef(function (e, n) {
        const {
            className: i,
            render: r,
            children: s,
            placeholder: o,
            style: a,
            ...l
          } = e,
          c = Fit(),
          u = c.useState("value"),
          d = c.useState("items"),
          h = c.useState("itemToStringLabel"),
          p = c.useState("hasSelectedValue"),
          f = !p && o != null && s == null,
          g = c.useState("hasNullItemLabel", f),
          _ = {
            value: u,
            placeholder: !p
          };
        let b = null;
        return typeof s == "function" ? b = s(u) : s != null ? b = s : f && !g ? b = o : Array.isArray(u) ? b = mE1(u, d, h) : b = VTh(u, d, h), Dm("span", e, {
          state: _,
          ref: [n, c.context.valueRef],
          props: [{
            children: b
          }, l],
          stateAttributesMapping: tEh
        });
      }), process.env.NODE_ENV !== "production" && (Yla.displayName = "SelectValue");
    }
  });
import * as AE1 from "./react-runtime/react/esm-index-production.js";
import { jsx as RE1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Xla,
  PE1 = L({
    "SelectPortal.js"() {
      E(), aWe(), KUt(), Xla = AE1.forwardRef(function (e, n) {
        const i = Fit(),
          r = i.useState("mounted"),
          s = i.useState("forceMount");
        return r || s ? RE1(VUt, {
          ref: n,
          ...e
        }) : null;
      }), process.env.NODE_ENV !== "production" && (Xla.displayName = "SelectPortal");
    }
  });
import * as ME1 from "./react-runtime/react/esm-index-production.js";
var nEh,
  Qla,
  DE1 = L({
    "SelectBackdrop.js"() {
      E(), aWe(), OW(), Noe(), Nm(), nEh = {
        ...jSt,
        ...mne
      }, Qla = ME1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = Fit(),
          l = a.useState("open"),
          c = a.useState("mounted"),
          u = a.useState("transitionStatus");
        return Dm("div", e, {
          state: {
            open: l,
            transitionStatus: u
          },
          ref: n,
          props: [{
            role: "presentation",
            hidden: !c,
            style: {
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, o],
          stateAttributesMapping: nEh
        });
      }), process.env.NODE_ENV !== "production" && (Qla.displayName = "SelectBackdrop");
    }
  });
function x1n(t) {
  return ria(19) ? t : t ? "true" : void 0;
}
var A1n = L({
  "inertValue.js"() {
    E(), sia();
  }
});
import * as iEh from "./react-runtime/react/esm-index-production.js";
function NE1() {
  return iEh.useContext(mLr);
}
var mLr,
  rEh = L({
    "CompositeListContext.js"() {
      E(), mLr = iEh.createContext({
        register: () => {},
        unregister: () => {},
        subscribeMapChange: () => () => {},
        nextIndexRef: {
          current: 0
        }
      }), process.env.NODE_ENV !== "production" && (mLr.displayName = "CompositeListContext");
    }
  });
import * as R1n from "./react-runtime/react/esm-index-production.js";
import { jsx as LE1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function P1n(t) {
  const {
      children: e,
      elementsRef: n,
      labelsRef: i,
      onMapChange: r
    } = t,
    s = Uc(r),
    [, o] = R1n.useState(!1),
    a = pB(FE1).current,
    l = pB(OE1).current,
    c = R1n.useRef(0),
    u = R1n.useRef(!0),
    d = R1n.useRef(null),
    h = R1n.useRef(null),
    p = Uc(() => {
      u.current || (u.current = !0, o(w => !w));
    }),
    f = Uc((w, T) => {
      l.set(w, T), p();
    }),
    g = Uc(w => {
      l.delete(w), p();
    }),
    _ = Uc(w => {
      const T = new Map();
      return n.current.length = 0, i && (i.current.length = 0), w.forEach(I => {
        T.set(I.element, {
          ...(I.registration.metadata ?? {}),
          index: I.index
        }), n.current[I.index] = I.element, i && (i.current[I.index] = I.registration.label !== void 0 ? I.registration.label : I.registration.textRef?.current?.textContent ?? I.element.textContent);
      }), c.current = n.current.length, T;
    });
  function b(w) {
    if (h.current?.disconnect(), h.current = null, typeof MutationObserver != "function" || w.length < 2) return;
    const T = new MutationObserver(A => {
      if (!jE1(A)) return;
      let P = null;
      for (const M of w) if (M.isConnected) {
        if (P && sEh(P, M) > 0) {
          T.disconnect(), p();
          return;
        }
        P = M;
      }
    });
    h.current = T;
    const I = new Set();
    for (let A = 1; A < w.length; A += 1) {
      const P = UE1(w[A - 1], w[A]);
      P && I.add(P);
    }
    I.forEach(A => T.observe(A, {
      childList: !0
    }));
  }
  const y = Uc(() => {
    const [w, T] = BE1(l),
      I = _(w),
      A = d.current,
      P = !A || A.length !== w.length || w.some((M, N) => {
        const O = A[N];
        return M.index !== O.index || M.element !== O.element || M.registration.index !== O.registration.index || M.registration.metadata !== O.registration.metadata;
      });
    b(T), d.current = w, u.current = !1, P && (a.forEach(M => M(I)), s(I));
  });
  Ru(() => (!u.current && d.current && _(d.current), () => {
    n.current = [], i && (i.current = []);
  }), [n, i, _]), Ru(() => {
    u.current && y();
  }), Ru(() => () => {
    h.current?.disconnect(), u.current = !0;
  }, []);
  const S = Uc(w => (a.add(w), () => {
      a.delete(w);
    })),
    k = R1n.useMemo(() => ({
      register: f,
      unregister: g,
      subscribeMapChange: S,
      nextIndexRef: c
    }), [f, g, S, c]);
  return LE1(mLr.Provider, {
    value: k,
    children: e
  });
}
function OE1() {
  return new Map();
}
function FE1() {
  return new Set();
}
function BE1(t) {
  const e = new Set(),
    n = [],
    i = [];
  t.forEach((s, o) => {
    if (!o.isConnected) return;
    const a = s.index,
      l = {
        index: a ?? -1,
        element: o,
        registration: s
      };
    a === null ? i.push(l) : a >= 0 && (e.add(a), n.push(l));
  });
  let r = 0;
  return i.sort((s, o) => sEh(s.element, o.element)), i.forEach(s => {
    for (; e.has(r);) r += 1;
    s.index = r, n.push(s), r += 1;
  }), e.size > 0 && n.sort((s, o) => s.index - o.index), [n, i.map(s => s.element)];
}
function UE1(t, e) {
  let n = t.parentElement;
  for (; n && !n.contains(e);) n = n.parentElement;
  return n;
}
function jE1(t) {
  for (const e of t) for (let n = 0; n < e.removedNodes.length; n += 1) if (e.removedNodes[n].isConnected) return !0;
  return !1;
}
function sEh(t, e) {
  return t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
var M1n = L({
    "CompositeList.js"() {
      E(), $Y(), L1(), Kv(), rEh();
    }
  }),
  oEh,
  aEh,
  $E1 = L({
    "arrow.js"() {
      E(), WSt(), oEh = t => ({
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
              padding: u = 0,
              offsetParent: d = "real"
            } = HRe(t, e) || {};
          if (c == null) return {};
          const h = uNr(u),
            p = {
              x: n,
              y: i
            },
            f = aNr(r),
            g = oNr(f),
            _ = await o.getDimensions(c),
            b = f === "y",
            y = b ? "top" : "left",
            S = b ? "bottom" : "right",
            k = b ? "clientHeight" : "clientWidth",
            w = s.reference[g] + s.reference[f] - p[f] - s.floating[g],
            T = p[f] - s.reference[f],
            I = d === "real" ? await o.getOffsetParent?.(c) : a.floating;
          let A = a.floating[k] || s.floating[g];
          (!A || !(await o.isElement?.(I))) && (A = a.floating[k] || s.floating[g]);
          const P = w / 2 - T / 2,
            M = A / 2 - _[g] / 2 - 1,
            N = Math.min(h[y], M),
            O = Math.min(h[S], M),
            U = N,
            j = A - _[g] - O,
            $ = A / 2 - _[g] / 2 + P,
            H = Caa(U, $, j),
            W = !l.arrow && khe(r) != null && $ !== H && s.reference[g] / 2 - ($ < U ? N : O) - _[g] / 2 < 0,
            z = W ? $ < U ? $ - U : $ - j : 0;
          return {
            [f]: p[f] + z,
            data: {
              [f]: H,
              centerOffset: $ - H - z,
              ...(W && {
                alignmentOffset: z
              })
            },
            reset: W
          };
        }
      }), aEh = (t, e) => {
        const {
          name: n,
          fn: i
        } = oEh(t);
        return {
          name: n,
          fn: i,
          options: [t, e]
        };
      };
    }
  }),
  lEh,
  HE1 = L({
    "hideMiddleware.js"() {
      E(), lEh = {
        name: "hide",
        async fn(t) {
          const {
              width: e,
              height: n,
              x: i,
              y: r
            } = t.rects.reference,
            s = e === 0 && n === 0 && i === 0 && r === 0,
            o = await t.platform.detectOverflow(t, {
              elementContext: "reference"
            });
          return {
            data: {
              referenceHidden: o.top - n >= 0 || o.right - e >= 0 || o.bottom - n >= 0 || o.left - e >= 0 || s
            }
          };
        }
      };
    }
  }),
  cEh,
  WE1 = L({
    "adaptiveOriginConstants.js"() {
      E(), cEh = {
        sideX: "left",
        sideY: "top"
      };
    }
  }),
  uEh,
  dEh,
  hEh,
  pEh,
  mEh,
  GE1 = L({
    "CommonPositionerCssVars.js"() {
      E(), uEh = "--available-width", dEh = "--available-height", hEh = "--anchor-width", pEh = "--anchor-height", mEh = "--transform-origin";
    }
  });
import * as $it from "./react-runtime/react/esm-index-production.js";
function fEh(t, e, n) {
  const i = t === "inline-start" || t === "inline-end";
  return {
    top: "top",
    right: i ? n ? "inline-start" : "inline-end" : "right",
    bottom: "bottom",
    left: i ? n ? "inline-end" : "inline-start" : "left"
  }[e];
}
function gEh(t, e, n) {
  const {
    rects: i,
    placement: r
  } = t;
  return {
    side: fEh(e, Ooe(r), n),
    align: khe(r) || "center",
    anchor: {
      width: i.reference.width,
      height: i.reference.height
    },
    positioner: {
      width: i.floating.width,
      height: i.floating.height
    }
  };
}
function D1n(t) {
  return qE1(t, nE1);
}
function qE1(t, e) {
  const {
      anchor: n,
      positionMethod: i = "absolute",
      side: r = "bottom",
      sideOffset: s = 0,
      align: o = "center",
      alignOffset: a = 0,
      collisionBoundary: l,
      collisionPadding: c = 5,
      sticky: u = !1,
      arrowPadding: d = 5,
      disableAnchorTracking: h = !1,
      inline: p,
      keepMounted: f = !1,
      floatingRootContext: g,
      mounted: _,
      collisionAvoidance: b,
      shift: y,
      nodeId: S,
      adaptiveOrigin: k,
      lazyFlip: w = !1,
      externalTree: T
    } = t,
    [I, A] = $it.useState(null);
  !_ && I !== null && A(null);
  const P = b.side || "flip",
    M = b.align || "flip",
    N = b.fallbackAxisSide || "end",
    O = y?.crossAxis ?? !1,
    U = y?.rootBoundary,
    j = typeof n == "function" ? n : void 0,
    $ = Uc(j),
    H = j ? $ : n,
    W = j6(n),
    z = j6(_),
    G = xD() === "rtl",
    Y = I || {
      top: "top",
      right: "right",
      bottom: "bottom",
      left: "left",
      "inline-end": G ? "left" : "right",
      "inline-start": G ? "right" : "left"
    }[r],
    Q = o === "center" ? Y : `${Y}-${o}`;
  let X = c;
  typeof X == "number" ? X = {
    top: X,
    right: X,
    bottom: X,
    left: X
  } : X && (X = {
    top: X.top || 0,
    right: X.right || 0,
    bottom: X.bottom || 0,
    left: X.left || 0
  });
  const ee = 1,
    te = r === "bottom" ? ee : 0,
    ie = r === "top" ? ee : 0,
    re = r === "right" ? ee : 0,
    se = r === "left" ? ee : 0,
    oe = {
      boundary: l === "clipping-ancestors" ? "clippingAncestors" : l,
      padding: X
    },
    le = $it.useRef(null),
    ce = j6(s),
    ae = j6(a),
    de = typeof s != "function" ? s : 0,
    ue = typeof a != "function" ? a : 0,
    pe = [];
  p && pe.push(p), pe.push(uhi(ct => {
    const ht = gEh(ct, r, G),
      xe = typeof ce.current == "function" ? ce.current(ht) : ce.current,
      lt = typeof ae.current == "function" ? ae.current(ht) : ae.current;
    return {
      mainAxis: xe,
      crossAxis: lt,
      alignmentAxis: lt
    };
  }, [de, ue, G, r]));
  const me = M === "none" && P !== "shift",
    fe = !me && (u || O || P === "shift"),
    be = P === "none" ? null : hhi({
      ...oe,
      padding: {
        top: X.top + ee + te,
        right: X.right + ee + se,
        bottom: X.bottom + ee + ie,
        left: X.left + ee + re
      },
      mainAxis: !O && P === "flip",
      crossAxis: M === "flip" ? "alignment" : !1,
      fallbackAxisSideDirection: N
    }),
    ge = me ? null : dhi({
      ...oe,
      rootBoundary: U,
      mainAxis: M !== "none",
      crossAxis: fe,
      limiter: u || O ? void 0 : rTh(ct => {
        if (!le.current) return {};
        const {
            width: ht,
            height: xe
          } = le.current.getBoundingClientRect(),
          lt = j0e(Ooe(ct.placement)),
          He = lt === "y" ? ht : xe,
          Ne = lt === "y" ? X.left + X.right : X.top + X.bottom;
        return {
          offset: He / 2 + Ne / 2
        };
      })
    }, [oe, u, O, U, X, M]);
  P === "shift" || M === "shift" || o === "center" ? pe.push(ge, be) : pe.push(be, ge), pe.push($Nr({
    ...oe,
    apply({
      elements: {
        floating: ct
      },
      availableWidth: ht,
      availableHeight: xe,
      rects: lt
    }) {
      if (!z.current) return;
      const He = ct.style;
      He.setProperty(Zla, `${ht}px`), He.setProperty(Jla, `${xe}px`);
      const Ne = _P(ct).devicePixelRatio || 1,
        {
          x: tt,
          y: ot,
          width: gt,
          height: pt
        } = lt.reference,
        mt = (Math.round((tt + gt) * Ne) - Math.round(tt * Ne)) / Ne,
        bt = (Math.round((ot + pt) * Ne) - Math.round(ot * Ne)) / Ne;
      He.setProperty(hEh, `${mt}px`), He.setProperty(pEh, `${bt}px`);
    }
  }), aEh(ct => ({
    element: le.current || e0(ct.elements.floating).createElement("div"),
    padding: le.current ? d : 0,
    offsetParent: "floating"
  }), [d]), {
    name: "transformOrigin",
    fn(ct) {
      const {
          elements: {
            floating: ht
          },
          middlewareData: xe,
          placement: lt,
          platform: He,
          rects: Ne,
          y: tt
        } = ct,
        ot = Ooe(lt),
        gt = khe(lt),
        pt = j0e(ot) === "y",
        mt = le.current,
        bt = typeof s == "function" ? s(gEh(ct, r, G)) : s;
      let It;
      if (!mt && gt && Math.abs(pt ? xe.shift?.x || 0 : xe.shift?.y || 0) <= 1) It = gt === "start" === (pt && He.isRTL?.(ht) === !0) ? "100%" : "0%";else {
        const Tt = pt ? xe.arrow?.x || 0 : xe.arrow?.y || 0,
          Gt = pt ? mt?.clientWidth || 0 : mt?.clientHeight || 0;
        It = `${Tt + Gt / 2}px`;
      }
      let Et = ot === "top" || ot === "left" ? `calc(100% + ${bt}px)` : `${-bt}px`;
      return fe && pt && Math.abs(xe.shift?.y || 0) > bt && (Et = `${Ne.reference.y + Ne.reference.height / 2 - tt}px`), ht.style.setProperty(mEh, pt ? `${It} ${Et}` : `${Et} ${It}`), {};
    }
  }, lEh, k), Ru(() => {
    !_ && g && g.update({
      referenceElement: null,
      floatingElement: null,
      domReferenceElement: null,
      positionReference: null
    });
  }, [_, g]);
  const _e = $it.useMemo(() => ({
      ancestorScroll: !h,
      elementResize: !h && typeof ResizeObserver < "u",
      layoutShift: !h && typeof IntersectionObserver < "u"
    }), [h]),
    {
      refs: Ee,
      elements: ye,
      x: Te,
      y: Ce,
      middlewareData: De,
      update: Re,
      placement: Me,
      context: Fe,
      isPositioned: we,
      floatingStyles: $e
    } = e({
      rootContext: g,
      open: f ? _ : void 0,
      placement: Q,
      middleware: pe,
      strategy: i,
      whileElementsMounted: f ? void 0 : (...ct) => S1n(...ct, _e),
      nodeId: S,
      externalTree: T
    }),
    {
      sideX: Le,
      sideY: qe
    } = De.adaptiveOrigin || cEh,
    Ue = we ? i : "fixed",
    Pe = $it.useMemo(() => {
      let ct;
      return we ? k ? ct = {
        position: Ue,
        [Le]: Te,
        [qe]: Ce
      } : ct = {
        ...$e,
        position: Ue
      } : ct = {
        position: Ue,
        top: 0,
        left: 0
      }, ct[Zla] = "100vw", ct[Jla] = "100vh", we || (ct.opacity = 0), ct;
    }, [k, Ue, Le, Te, qe, Ce, $e, we]),
    Oe = $it.useRef(null);
  Ru(() => {
    if (!_) return;
    const ct = W.current,
      ht = typeof ct == "function" ? ct() : ct,
      lt = (vEh(ht) ? ht.current : ht) || null || null;
    lt !== Oe.current && (Ee.setPositionReference(lt), Oe.current = lt);
  }, [_, Ee, H, W]), $it.useEffect(() => {
    if (!_) return;
    const ct = W.current;
    typeof ct != "function" && vEh(ct) && ct.current !== Oe.current && (Ee.setPositionReference(ct.current), Oe.current = ct.current);
  }, [_, Ee, H, W]), $it.useEffect(() => {
    if (f && _ && ye.reference && ye.floating) return S1n(ye.reference, ye.floating, Re, _e);
  }, [f, _, ye, Re, _e]);
  const Je = Ooe(Me),
    it = fEh(r, Je, G),
    rt = khe(Me) || "center",
    Ke = !!De.hide?.referenceHidden;
  Ru(() => {
    w && _ && we && Je !== Y && A(Je);
  }, [w, _, we, Je, Y]);
  const nt = $it.useMemo(() => ({
      position: "absolute",
      top: De.arrow?.y,
      left: De.arrow?.x
    }), [De.arrow]),
    ze = De.arrow?.centerOffset !== 0;
  return $it.useMemo(() => ({
    positionerStyles: Pe,
    arrowStyles: nt,
    arrowRef: le,
    arrowUncentered: ze,
    side: it,
    align: rt,
    physicalSide: Je,
    anchorHidden: Ke,
    refs: Ee,
    context: Fe,
    isPositioned: we,
    update: Re
  }), [Pe, nt, le, ze, it, rt, Je, Ke, Ee, Fe, we, Re]);
}
function vEh(t) {
  return t != null && "current" in t;
}
var Zla,
  Jla,
  N1n = L({
    "useAnchorPositioning.js"() {
      E(), WSt(), H8(), Kv(), e5e(), L1(), rE1(), Vj(), $E1(), HE1(), WE1(), GE1(), k1n(), tC(), Oit(), Zla = uEh, Jla = dEh;
    }
  });
import * as _Eh from "./react-runtime/react/esm-index-production.js";
function bEh() {
  const t = _Eh.useContext(fLr);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>." : N1(59));
  return t;
}
var fLr,
  eca = L({
    "SelectPositionerContext.js"() {
      E(), Mk(), fLr = _Eh.createContext(void 0), process.env.NODE_ENV !== "production" && (fLr.displayName = "SelectPositionerContext");
    }
  });
import * as zE1 from "./react-runtime/react/esm-index-production.js";
import { jsx as VE1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var njt,
  jhi = L({
    "InternalBackdrop.js"() {
      E(), njt = zE1.forwardRef(function (e, n) {
        const {
          cutout: i,
          ...r
        } = e;
        let s;
        if (i) {
          const o = i.getBoundingClientRect();
          s = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${o.left}px ${o.top}px,${o.left}px ${o.bottom}px,${o.right}px ${o.bottom}px,${o.right}px ${o.top}px,${o.left}px ${o.top}px)`;
        }
        return VE1("div", {
          ref: n,
          role: "presentation",
          "data-base-ui-inert": "",
          ...r,
          style: {
            position: "fixed",
            inset: 0,
            userSelect: "none",
            WebkitUserSelect: "none",
            clipPath: s
          }
        });
      }), process.env.NODE_ENV !== "production" && (njt.displayName = "InternalBackdrop");
    }
  });
function gLr(t, e) {
  t && Object.assign(t.style, e);
}
var tca,
  nca = L({
    "utils.js"() {
      E(), tca = {
        position: "relative",
        maxHeight: "100%",
        overflowX: "hidden",
        overflowY: "auto"
      };
    }
  });
function ijt(t) {
  return t === "starting" ? lCh : SA;
}
var rjt = L({
  "getDisabledMountTransitionStyles.js"() {
    E(), kE(), l_e();
  }
});
function L1n(t, e, {
  styles: n,
  transitionStatus: i,
  props: r,
  refs: s,
  hidden: o,
  inert: a = !1
}) {
  const l = {
    ...n
  };
  return a && (l.pointerEvents = "none"), Dm("div", t, {
    state: e,
    ref: s,
    props: [{
      role: "presentation",
      hidden: o,
      style: l
    }, ijt(i), r],
    stateAttributesMapping: jSt
  });
}
var O1n = L({
  "usePositioner.js"() {
    E(), OW(), Nm(), rjt();
  }
});
function vLr(t, e) {
  return Bui(t) ? t : e;
}
function yEh(t, e, n) {
  return /hidden|clip/.test(t.getComputedStyle(vLr(e, n)).overflowY);
}
function KE1(t) {
  if (typeof document > "u") return !1;
  const e = e0(t);
  return _P(e).innerWidth - e.documentElement.clientWidth > 0;
}
function YE1(t) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
  const n = e0(t),
    i = n.documentElement,
    r = n.body,
    s = vLr(i, r),
    o = s.style.overflowY,
    a = i.style.scrollbarGutter;
  i.style.scrollbarGutter = "stable", s.style.overflowY = "scroll";
  const l = s.offsetWidth;
  s.style.overflowY = "hidden";
  const c = s.offsetWidth;
  return s.style.overflowY = o, i.style.scrollbarGutter = a, l === c;
}
function XE1(t) {
  const e = e0(t),
    n = e.documentElement,
    i = e.body,
    r = vLr(n, i),
    s = {
      overflowY: r.style.overflowY,
      overflowX: r.style.overflowX
    };
  return Object.assign(r.style, {
    overflowY: "hidden",
    overflowX: "hidden"
  }), () => {
    Object.assign(r.style, s);
  };
}