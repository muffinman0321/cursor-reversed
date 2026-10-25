function Xcf(e) {
  const {
      id: t,
      value: n,
      defaultValue: i = null,
      onValueChange: r,
      open: s,
      defaultOpen: o = !1,
      onOpenChange: a,
      name: c,
      form: l,
      autoComplete: u,
      disabled: h = !1,
      readOnly: p = !1,
      required: g = !1,
      modal: f = !0,
      actionsRef: v,
      inputRef: b,
      onOpenChangeComplete: y,
      items: w,
      multiple: E = !1,
      itemToStringLabel: x,
      itemToStringValue: A,
      isItemEqualToValue: M = a1n,
      highlightItemOnHover: D = !0,
      children: L
    } = e,
    {
      clearErrors: O
    } = u_e(),
    {
      setDirty: F,
      setTouched: H,
      setFocused: B,
      validityData: G,
      setFilled: j,
      name: q,
      disabled: z,
      validation: Y,
      validationMode: Z
    } = nq(),
    X = K6e({
      id: t
    }),
    K = z || h,
    Q = q ?? c,
    [te, ee] = Nee({
      controlled: n,
      default: E ? i ?? ZU : i,
      name: "Select",
      state: "value"
    }),
    [ne, oe] = Nee({
      controlled: s,
      default: o,
      name: "Select",
      state: "open"
    }),
    ce = n8.useRef([]),
    le = n8.useRef([]),
    ue = n8.useRef(null),
    de = n8.useRef(null),
    pe = n8.useRef(0),
    fe = n8.useRef(null),
    me = n8.useRef([]),
    Ce = n8.useRef(!1),
    ye = n8.useRef(null),
    ke = n8.useRef(null),
    Re = n8.useRef({
      allowSelectedMouseUp: !1,
      allowUnselectedMouseUp: !1,
      dragY: 0
    }),
    Ne = n8.useRef(!1),
    Ke = n8.useRef(te),
    {
      mounted: qe,
      setMounted: je,
      transitionStatus: it
    } = o_e(ne),
    {
      openMethod: Ge,
      triggerProps: Xe
    } = RSs(ne),
    Be = oF(() => new kDe({
      id: X,
      labelId: void 0,
      modal: f,
      multiple: E,
      itemToStringLabel: x,
      itemToStringValue: A,
      isItemEqualToValue: M,
      value: te,
      open: ne,
      mounted: qe,
      transitionStatus: it,
      items: w,
      forceMount: !1,
      openMethod: null,
      activeIndex: null,
      selectedIndex: null,
      popupProps: BE,
      triggerProps: BE,
      triggerElement: null,
      positionerElement: null,
      listElement: null,
      popupSide: null,
      scrollUpArrowVisible: !1,
      scrollDownArrowVisible: !1,
      hasScrollArrows: !1
    }, {
      setValue: Bw,
      setOpen: Bw,
      handleScrollArrowVisibility: Bw,
      onOpenChangeComplete: Bw,
      listRef: ce,
      popupRef: ue,
      scrollHandlerRef: de,
      scrollArrowsMountedCountRef: pe,
      valueRef: fe,
      valuesRef: me,
      labelsRef: le,
      typingRef: Ce,
      selectionRef: Re,
      firstItemTextRef: ye,
      selectedItemTextRef: ke,
      alignItemWithTriggerActiveRef: Ne,
      initialValueRef: Ke
    }, cwl)).current,
    dt = Be.useState("activeIndex"),
    et = Be.useState("selectedIndex"),
    Qe = Be.useState("triggerElement"),
    lt = Be.useState("positionerElement"),
    xe = yaf(Ge),
    rt = Ge ?? xe,
    Ue = n8.useMemo(() => E ? "" : N0e(te, A), [E, te, A]),
    mt = n8.useMemo(() => E && Array.isArray(te) ? te.map(an => N0e(an, A)) : N0e(te, A), [E, te, A]),
    at = vN(Qe),
    Je = Dl(() => mt);
  U_t(at, X, te, Je, !K, c);
  const ht = E ? Array.isArray(te) && te.length > 0 : te != null && Ue !== "";
  Bl(() => {
    j(ht);
  }, [ht, j]), Bl(function () {
    const pn = o1n(me.current, te, M, E);
    pn === null && (ke.current = null), !ne && Be.set("selectedIndex", pn);
  }, [E, ne, te, M, Be]), nde(te, () => {
    O(Q), F(iwl(te, G.initialValue, M)), Y.change(te);
  });
  const Ot = Dl((an, pn) => {
      a?.(an, pn), !pn.isCanceled && (oe(an), !an && (pn.reason === EDe || pn.reason === s4t) && (H(!0), B(!1), Z === "onBlur" && Y.commit(te)));
    }),
    Tt = Dl(() => {
      je(!1), Be.update({
        activeIndex: null,
        openMethod: null,
        scrollUpArrowVisible: !1,
        scrollDownArrowVisible: !1
      }), y?.(!1);
    });
  hG({
    enabled: !v,
    open: ne,
    ref: ue,
    onComplete() {
      ne || Tt();
    }
  }), n8.useImperativeHandle(v, () => ({
    unmount: Tt
  }), [Tt]);
  const Wt = Dl((an, pn) => {
      r?.(an, pn), !pn.isCanceled && ee(an);
    }),
    Ht = Dl(an => {
      const pn = uwl(an.scrollHeight, an.clientHeight),
        In = Kcf(an.scrollTop, pn),
        Nn = In > 0,
        Ln = In < pn;
      Be.set("scrollUpArrowVisible", Nn), Be.set("scrollDownArrowVisible", Ln);
    }),
    Pt = Ukl({
      open: ne,
      onOpenChange: Ot,
      elements: {
        reference: Qe,
        floating: lt
      }
    }),
    Kt = P_t(Pt, {
      enabled: !K,
      event: "mousedown"
    }),
    gt = N_t(Pt),
    st = vSs(Pt, {
      enabled: !K,
      listRef: ce,
      activeIndex: dt,
      selectedIndex: et,
      disabledIndices: ZU,
      onNavigate(an) {
        an === null && !ne || Be.set("activeIndex", an);
      },
      focusItemOnHover: D
    }),
    tt = bSs(Pt, {
      enabled: !K && (ne || !p && !E),
      listRef: le,
      activeIndex: dt,
      selectedIndex: et,
      disabledIndices: an => xys(ce.current[an]),
      onMatch(an) {
        ne ? Be.set("activeIndex", an) : Wt(me.current[an], ih(nL));
      },
      onTyping(an) {
        Ce.current = an;
      }
    }),
    St = n8.useMemo(() => QU(tt.reference, st.reference, gt.reference, Kt.reference, Xe), [Kt.reference, tt.reference, st.reference, gt.reference, Xe]),
    kt = n8.useMemo(() => QU(DZe, tt.floating, st.floating, gt.floating), [tt.floating, st.floating, gt.floating]),
    bt = st.item ?? BE;
  Be.useContextCallback("setValue", Wt), Be.useContextCallback("setOpen", Ot), Be.useContextCallback("handleScrollArrowVisibility", Ht), Be.useContextCallback("onOpenChangeComplete", y), jyl(() => {
    Be.update({
      popupProps: kt,
      triggerProps: St
    });
  }), Be.useSyncedValues({
    id: X,
    modal: f,
    multiple: E,
    value: te,
    open: ne,
    mounted: qe,
    transitionStatus: it,
    popupProps: kt,
    triggerProps: St,
    items: w,
    itemToStringLabel: x,
    itemToStringValue: A,
    isItemEqualToValue: M,
    openMethod: rt
  });
  const Bt = n8.useMemo(() => ({
      disabled: K,
      readOnly: p,
      required: g,
      multiple: E,
      highlightItemOnHover: D,
      itemProps: bt
    }), [K, p, g, E, D, bt]),
    Xt = xse(b, Y.inputRef),
    tn = E ? void 0 : Q,
    ln = n8.useMemo(() => !E || !Array.isArray(te) || !Q ? null : te.map(an => {
      const pn = N0e(an, A);
      return MRi("input", {
        type: "hidden",
        form: l,
        name: Q,
        value: pn,
        disabled: K
      }, pn);
    }), [E, te, l, Q, A, K]);
  return Ycf(TRi.Provider, {
    value: Be,
    children: [MRi(ERi.Provider, {
      value: Bt,
      children: MRi(IRi.Provider, {
        value: Pt,
        children: L
      })
    }), MRi("input", {
      ...Y.getValidationProps(K, {
        onFocus() {
          Be.state.triggerElement?.focus({
            focusVisible: !0
          });
        },
        onChange(an) {
          if (an.nativeEvent.defaultPrevented || K || p) return;
          const pn = an.currentTarget.value,
            In = ih(nL, an.nativeEvent);
          function Nn() {
            if (E) return;
            const Ln = pn.toLowerCase();
            let Ni = me.current.findIndex(Qn => N0e(Qn, A).toLowerCase() === Ln || LZe(Qn, x).toLowerCase() === Ln);
            Ni === -1 && (Ni = me.current.findIndex((Qn, Bn) => {
              const Ti = le.current[Bn];
              return Ti != null && Ti.toLowerCase() === Ln;
            }));
            const Hi = me.current[Ni];
            Hi != null && Wt(Hi, In);
          }
          Be.set("forceMount", !0), queueMicrotask(Nn);
        }
      }),
      id: X && tn == null ? `${X}-hidden-input` : void 0,
      form: l,
      name: tn,
      autoComplete: u,
      value: Ue,
      disabled: K,
      required: g && !(E && ht),
      readOnly: p,
      ref: Xt,
      style: Q ? T_t : xZe,
      tabIndex: -1,
      "aria-hidden": !0,
      suppressHydrationWarning: !0
    }), ln]
  });
}
var Zcf = W({
  "SelectRoot.js"() {
    I(), AZe(), Hve(), R$(), Vyl(), Saf(), Ays(), n_e(), of(), ay(), SDe(), e0(), RDe(), mG(), $_t(), Y6e(), a_e(), jcf(), Zy(), pG(), d_e(), f4t(), PZe(), NZe(), c1n(), dwl(), Q6e(), i_(), $kl(), L_t(), O_t(), _Ss(), ySs(), Ase(), W5();
  }
});
function hwl(e, t) {
  return e ?? t;
}
var pwl = W({
  "resolveAriaLabelledBy.js"() {
    "use client";

    I();
  }
});
function MSs(e, t) {
  const n = Qcf(t);
  return e.clientX >= n.left - l1n && e.clientX <= n.right + l1n && e.clientY >= n.top - l1n && e.clientY <= n.bottom + l1n;
}
function Qcf(e) {
  const t = e.getBoundingClientRect(),
    n = kA(e);
  if (dAi) return t;
  const i = n.getComputedStyle(e, "::before"),
    r = n.getComputedStyle(e, "::after");
  if (!(i.content !== "none" || r.content !== "none")) return t;
  const o = parseFloat(i.width) || 0,
    a = parseFloat(i.height) || 0,
    c = parseFloat(r.width) || 0,
    l = parseFloat(r.height) || 0,
    u = Math.max(t.width, o, c),
    h = Math.max(t.height, a, l),
    p = u - t.width,
    g = h - t.height;
  return {
    left: t.left - p / 2,
    right: t.right + p / 2,
    top: t.top - g / 2,
    bottom: t.bottom + g / 2
  };
}
var l1n,
  DSs = W({
    "getPseudoElementBounds.js"() {
      I(), Uw(), ays(), l1n = 5;
    }
  }),
  mwl,
  Jcf = W({
    "SelectTriggerDataAttributes.js"() {
      I(), mwl = "data-popup-side";
    }
  });
import * as PSs from "./react-runtime/react/esm-index-production.js";
var gwl,
  fwl,
  LSs,
  elf = W({
    "SelectTrigger.js"() {
      I(), O6(), lF(), SDe(), RDe(), mG(), QY(), F6(), rX(), mp(), DSs(), Zy(), Y6e(), pwl(), Jcf(), P$(), Ase(), fN(), i_(), kZe(), gwl = 400, fwl = {
        ...k_t,
        ...Nse,
        popupSide: e => e ? {
          [mwl]: e
        } : null,
        value: () => null
      }, LSs = PSs.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            id: s,
            disabled: o = !1,
            nativeButton: a = !0,
            style: c,
            ...l
          } = t,
          {
            setTouched: u,
            setFocused: h,
            validationMode: p,
            validation: g,
            state: f,
            disabled: v
          } = nq(),
          {
            labelId: b
          } = ZY(),
          y = s4e(),
          {
            readOnly: w,
            required: E,
            disabled: x
          } = CRi(),
          A = v || x || o,
          M = y.useState("open"),
          D = y.useState("mounted"),
          L = y.useState("value"),
          O = y.useState("triggerProps"),
          F = y.useState("positionerElement"),
          H = y.useState("listElement"),
          B = y.useState("popupSide"),
          G = y.useState("id"),
          j = y.useState("labelId"),
          q = y.useState("hasSelectedValue"),
          z = D && F ? B : null,
          Y = s ?? G,
          Z = hwl(b, j);
        K6e({
          id: s
        });
        const X = vN(F),
          K = PSs.useRef(null),
          {
            getButtonProps: Q,
            buttonRef: te
          } = D$({
            disabled: A,
            native: a
          }),
          ee = y.useStateSetter("triggerElement"),
          ne = tL(),
          oe = tL(),
          ce = tL();
        PSs.useEffect(() => {
          if (M) return ce.start(gwl, () => {
            y.context.selectionRef.current.allowUnselectedMouseUp = !0, y.context.selectionRef.current.allowSelectedMouseUp = !0;
          }), () => {
            ce.clear();
          };
          y.context.selectionRef.current = {
            allowSelectedMouseUp: !1,
            allowUnselectedMouseUp: !1,
            dragY: 0
          }, oe.clear();
        }, [M, y, oe, ce]);
        const le = QU(O, {
            id: Y,
            role: "combobox",
            "aria-expanded": M,
            "aria-haspopup": "listbox",
            "aria-controls": M ? H?.id ?? bAi(F)?.id : void 0,
            "aria-labelledby": Z,
            "aria-readonly": w || void 0,
            "aria-required": E || void 0,
            tabIndex: A ? -1 : 0,
            onFocus(pe) {
              h(!0), M && y.context.alignItemWithTriggerActiveRef.current && y.context.setOpen(!1, ih(nL, pe.nativeEvent)), ne.start(0, () => {
                y.set("forceMount", !0);
              });
            },
            onBlur(pe) {
              Gm(F, pe.relatedTarget) || (u(!0), h(!1), p === "onBlur" && g.commit(L));
            },
            onMouseDown(pe) {
              if (M) return;
              const fe = $k(pe.currentTarget);
              function me(Ce) {
                if (!K.current) return;
                const ye = Ce.target;
                Gm(K.current, ye) || Gm(X.current, ye) || MSs(Ce, K.current) || y.context.setOpen(!1, ih(I0n, Ce));
              }
              oe.start(0, () => {
                fe.addEventListener("mouseup", me, {
                  once: !0
                });
              });
            }
          }, l, Q),
          ue = g.getValidationProps(A, le);
        ue.role = "combobox";
        const de = {
          ...f,
          open: M,
          disabled: A,
          value: L,
          readOnly: w,
          popupSide: z,
          placeholder: !q
        };
        return pp("button", t, {
          ref: [n, K, te, ee],
          state: de,
          stateAttributesMapping: fwl,
          props: ue
        });
      }), process.env.NODE_ENV !== "production" && (LSs.displayName = "SelectTrigger");
    }
  });
import * as tlf from "./react-runtime/react/esm-index-production.js";
var vwl,
  NSs,
  nlf = W({
    "SelectValue.js"() {
      I(), mp(), RDe(), f4t(), vwl = {
        value: () => null
      }, NSs = tlf.forwardRef(function (t, n) {
        const {
            className: i,
            render: r,
            children: s,
            placeholder: o,
            style: a,
            ...c
          } = t,
          l = s4e(),
          u = l.useState("value"),
          h = l.useState("items"),
          p = l.useState("itemToStringLabel"),
          g = l.useState("hasSelectedValue"),
          f = !g && o != null && s == null,
          v = l.useState("hasNullItemLabel", f),
          b = {
            value: u,
            placeholder: !g
          };
        let y = null;
        return typeof s == "function" ? y = s(u) : s != null ? y = s : f && !v ? y = o : Array.isArray(u) ? y = Gcf(u, h, p) : y = awl(u, h, p), pp("span", t, {
          state: b,
          ref: [n, l.context.valueRef],
          props: [{
            children: y
          }, c],
          stateAttributesMapping: vwl
        });
      }), process.env.NODE_ENV !== "production" && (NSs.displayName = "SelectValue");
    }
  });
import * as ilf from "./react-runtime/react/esm-index-production.js";
import { jsx as rlf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var OSs,
  slf = W({
    "SelectPortal.js"() {
      I(), RDe(), D_t(), OSs = ilf.forwardRef(function (t, n) {
        const i = s4e(),
          r = i.useState("mounted"),
          s = i.useState("forceMount");
        return r || s ? rlf(M_t, {
          ref: n,
          ...t
        }) : null;
      }), process.env.NODE_ENV !== "production" && (OSs.displayName = "SelectPortal");
    }
  });
import * as olf from "./react-runtime/react/esm-index-production.js";
var _wl,
  FSs,
  alf = W({
    "SelectBackdrop.js"() {
      I(), RDe(), F6(), JY(), mp(), _wl = {
        ...SZe,
        ...tq
      }, FSs = olf.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          a = s4e(),
          c = a.useState("open"),
          l = a.useState("mounted"),
          u = a.useState("transitionStatus");
        return pp("div", t, {
          state: {
            open: c,
            transitionStatus: u
          },
          ref: n,
          props: [{
            role: "presentation",
            hidden: !l,
            style: {
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, o],
          stateAttributesMapping: _wl
        });
      }), process.env.NODE_ENV !== "production" && (FSs.displayName = "SelectBackdrop");
    }
  });
function v4t(e) {
  return Ygs(19) ? e : e ? "true" : void 0;
}
var _4t = W({
  "inertValue.js"() {
    I(), Xgs();
  }
});
import * as bwl from "./react-runtime/react/esm-index-production.js";
function clf() {
  return bwl.useContext(DRi);
}
var DRi,
  ywl = W({
    "CompositeListContext.js"() {
      I(), DRi = bwl.createContext({
        register: () => {},
        unregister: () => {},
        subscribeMapChange: () => () => {},
        nextIndexRef: {
          current: 0
        }
      }), process.env.NODE_ENV !== "production" && (DRi.displayName = "CompositeListContext");
    }
  });
import * as b4t from "./react-runtime/react/esm-index-production.js";
import { jsx as llf } from "./react-runtime/react/esm-jsx-runtime-production.js";
function u1n(e) {
  const {
      children: t,
      elementsRef: n,
      labelsRef: i,
      onMapChange: r
    } = e,
    s = Dl(r),
    [, o] = b4t.useState(!1),
    a = oF(dlf).current,
    c = oF(ulf).current,
    l = b4t.useRef(0),
    u = b4t.useRef(!0),
    h = b4t.useRef(null),
    p = b4t.useRef(null),
    g = Dl(() => {
      u.current || (u.current = !0, o(A => !A));
    }),
    f = Dl((A, M) => {
      c.set(A, M), g();
    }),
    v = Dl(A => {
      c.delete(A), g();
    }),
    b = Dl(A => {
      const M = new Map();
      return n.current.length = 0, i && (i.current.length = 0), A.forEach(D => {
        M.set(D.element, {
          ...(D.registration.metadata ?? {}),
          index: D.index
        }), n.current[D.index] = D.element, i && (i.current[D.index] = D.registration.label !== void 0 ? D.registration.label : D.registration.textRef?.current?.textContent ?? D.element.textContent);
      }), l.current = n.current.length, M;
    });
  function y(A) {
    if (p.current?.disconnect(), p.current = null, typeof MutationObserver != "function" || A.length < 2) return;
    const M = new MutationObserver(L => {
      if (!mlf(L)) return;
      let O = null;
      for (const F of A) if (F.isConnected) {
        if (O && Swl(O, F) > 0) {
          M.disconnect(), g();
          return;
        }
        O = F;
      }
    });
    p.current = M;
    const D = new Set();
    for (let L = 1; L < A.length; L += 1) {
      const O = plf(A[L - 1], A[L]);
      O && D.add(O);
    }
    D.forEach(L => M.observe(L, {
      childList: !0
    }));
  }
  const w = Dl(() => {
    const [A, M] = hlf(c),
      D = b(A),
      L = h.current,
      O = !L || L.length !== A.length || A.some((F, H) => {
        const B = L[H];
        return F.index !== B.index || F.element !== B.element || F.registration.index !== B.registration.index || F.registration.metadata !== B.registration.metadata;
      });
    y(M), h.current = A, u.current = !1, O && (a.forEach(F => F(D)), s(D));
  });
  Bl(() => (!u.current && h.current && b(h.current), () => {
    n.current = [], i && (i.current = []);
  }), [n, i, b]), Bl(() => {
    u.current && w();
  }), Bl(() => () => {
    p.current?.disconnect(), u.current = !0;
  }, []);
  const E = Dl(A => (a.add(A), () => {
      a.delete(A);
    })),
    x = b4t.useMemo(() => ({
      register: f,
      unregister: v,
      subscribeMapChange: E,
      nextIndexRef: l
    }), [f, v, E, l]);
  return llf(DRi.Provider, {
    value: x,
    children: t
  });
}
function ulf() {
  return new Map();
}
function dlf() {
  return new Set();
}
function hlf(e) {
  const t = new Set(),
    n = [],
    i = [];
  e.forEach((s, o) => {
    if (!o.isConnected) return;
    const a = s.index,
      c = {
        index: a ?? -1,
        element: o,
        registration: s
      };
    a === null ? i.push(c) : a >= 0 && (t.add(a), n.push(c));
  });
  let r = 0;
  return i.sort((s, o) => Swl(s.element, o.element)), i.forEach(s => {
    for (; t.has(r);) r += 1;
    s.index = r, n.push(s), r += 1;
  }), t.size > 0 && n.sort((s, o) => s.index - o.index), [n, i.map(s => s.element)];
}
function plf(e, t) {
  let n = e.parentElement;
  for (; n && !n.contains(t);) n = n.parentElement;
  return n;
}
function mlf(e) {
  for (const t of e) for (let n = 0; n < t.removedNodes.length; n += 1) if (t.removedNodes[n].isConnected) return !0;
  return !1;
}
function Swl(e, t) {
  return e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
var d1n = W({
    "CompositeList.js"() {
      I(), R$(), ay(), of(), ywl();
    }
  }),
  kwl,
  wwl,
  glf = W({
    "arrow.js"() {
      I(), TZe(), kwl = e => ({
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
              padding: u = 0,
              offsetParent: h = "real"
            } = e_e(e, t) || {};
          if (l == null) return {};
          const p = EAi(u),
            g = {
              x: n,
              y: i
            },
            f = wAi(r),
            v = kAi(f),
            b = await o.getDimensions(l),
            y = f === "y",
            w = y ? "top" : "left",
            E = y ? "bottom" : "right",
            x = y ? "clientHeight" : "clientWidth",
            A = s.reference[v] + s.reference[f] - g[f] - s.floating[v],
            M = g[f] - s.reference[f],
            D = h === "real" ? await o.getOffsetParent?.(l) : a.floating;
          let L = a.floating[x] || s.floating[v];
          (!L || !(await o.isElement?.(D))) && (L = a.floating[x] || s.floating[v]);
          const O = A / 2 - M / 2,
            F = L / 2 - b[v] / 2 - 1,
            H = Math.min(p[w], F),
            B = Math.min(p[E], F),
            G = H,
            j = L - b[v] - B,
            q = L / 2 - b[v] / 2 + O,
            z = mys(G, q, j),
            Y = !c.arrow && Lee(r) != null && q !== z && s.reference[v] / 2 - (q < G ? H : B) - b[v] / 2 < 0,
            Z = Y ? q < G ? q - G : q - j : 0;
          return {
            [f]: g[f] + Z,
            data: {
              [f]: z,
              centerOffset: q - z - Z,
              ...(Y && {
                alignmentOffset: Z
              })
            },
            reset: Y
          };
        }
      }), wwl = (e, t) => {
        const {
          name: n,
          fn: i
        } = kwl(e);
        return {
          name: n,
          fn: i,
          options: [e, t]
        };
      };
    }
  }),
  Cwl,
  flf = W({
    "hideMiddleware.js"() {
      I(), Cwl = {
        name: "hide",
        async fn(e) {
          const {
              width: t,
              height: n,
              x: i,
              y: r
            } = e.rects.reference,
            s = t === 0 && n === 0 && i === 0 && r === 0,
            o = await e.platform.detectOverflow(e, {
              elementContext: "reference"
            });
          return {
            data: {
              referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || s
            }
          };
        }
      };
    }
  }),
  Twl,
  vlf = W({
    "adaptiveOriginConstants.js"() {
      I(), Twl = {
        sideX: "left",
        sideY: "top"
      };
    }
  }),
  Ewl,
  Iwl,
  xwl,
  Awl,
  Rwl,
  _lf = W({
    "CommonPositionerCssVars.js"() {
      I(), Ewl = "--available-width", Iwl = "--available-height", xwl = "--anchor-width", Awl = "--anchor-height", Rwl = "--transform-origin";
    }
  });
import * as a4e from "./react-runtime/react/esm-index-production.js";
function Mwl(e, t, n) {
  const i = e === "inline-start" || e === "inline-end";
  return {
    top: "top",
    right: i ? n ? "inline-start" : "inline-end" : "right",
    bottom: "bottom",
    left: i ? n ? "inline-end" : "inline-start" : "left"
  }[t];
}
function Dwl(e, t, n) {
  const {
    rects: i,
    placement: r
  } = e;
  return {
    side: Mwl(t, tX(r), n),
    align: Lee(r) || "center",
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
function y4t(e) {
  return blf(e, Rcf);
}
function blf(e, t) {
  const {
      anchor: n,
      positionMethod: i = "absolute",
      side: r = "bottom",
      sideOffset: s = 0,
      align: o = "center",
      alignOffset: a = 0,
      collisionBoundary: c,
      collisionPadding: l = 5,
      sticky: u = !1,
      arrowPadding: h = 5,
      disableAnchorTracking: p = !1,
      inline: g,
      keepMounted: f = !1,
      floatingRootContext: v,
      mounted: b,
      collisionAvoidance: y,
      shift: w,
      nodeId: E,
      adaptiveOrigin: x,
      lazyFlip: A = !1,
      externalTree: M
    } = e,
    [D, L] = a4e.useState(null);
  !b && D !== null && L(null);
  const O = y.side || "flip",
    F = y.align || "flip",
    H = y.fallbackAxisSide || "end",
    B = w?.crossAxis ?? !1,
    G = w?.rootBoundary,
    j = typeof n == "function" ? n : void 0,
    q = Dl(j),
    z = j ? q : n,
    Y = vN(n),
    Z = vN(b),
    K = IM() === "rtl",
    Q = D || {
      top: "top",
      right: "right",
      bottom: "bottom",
      left: "left",
      "inline-end": K ? "left" : "right",
      "inline-start": K ? "right" : "left"
    }[r],
    te = o === "center" ? Q : `${Q}-${o}`;
  let ee = l;
  typeof ee == "number" ? ee = {
    top: ee,
    right: ee,
    bottom: ee,
    left: ee
  } : ee && (ee = {
    top: ee.top || 0,
    right: ee.right || 0,
    bottom: ee.bottom || 0,
    left: ee.left || 0
  });
  const ne = 1,
    oe = r === "bottom" ? ne : 0,
    ce = r === "top" ? ne : 0,
    le = r === "right" ? ne : 0,
    ue = r === "left" ? ne : 0,
    de = {
      boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
      padding: ee
    },
    pe = a4e.useRef(null),
    fe = vN(s),
    me = vN(a),
    Ce = typeof s != "function" ? s : 0,
    ye = typeof a != "function" ? a : 0,
    ke = [];
  g && ke.push(g), ke.push(iRi(gt => {
    const st = Dwl(gt, r, K),
      tt = typeof fe.current == "function" ? fe.current(st) : fe.current,
      St = typeof me.current == "function" ? me.current(st) : me.current;
    return {
      mainAxis: tt,
      crossAxis: St,
      alignmentAxis: St
    };
  }, [Ce, ye, K, r]));
  const Re = F === "none" && O !== "shift",
    Ne = !Re && (u || B || O === "shift"),
    Ke = O === "none" ? null : sRi({
      ...de,
      padding: {
        top: ee.top + ne + oe,
        right: ee.right + ne + ue,
        bottom: ee.bottom + ne + ce,
        left: ee.left + ne + le
      },
      mainAxis: !B && O === "flip",
      crossAxis: F === "flip" ? "alignment" : !1,
      fallbackAxisSideDirection: H
    }),
    qe = Re ? null : rRi({
      ...de,
      rootBoundary: G,
      mainAxis: F !== "none",
      crossAxis: Ne,
      limiter: u || B ? void 0 : vkl(gt => {
        if (!pe.current) return {};
        const {
            width: st,
            height: tt
          } = pe.current.getBoundingClientRect(),
          St = Que(tX(gt.placement)),
          kt = St === "y" ? st : tt,
          bt = St === "y" ? ee.left + ee.right : ee.top + ee.bottom;
        return {
          offset: kt / 2 + bt / 2
        };
      })
    }, [de, u, B, G, ee, F]);
  O === "shift" || F === "shift" || o === "center" ? ke.push(qe, Ke) : ke.push(Ke, qe), ke.push(oRi({
    ...de,
    apply({
      elements: {
        floating: gt
      },
      availableWidth: st,
      availableHeight: tt,
      rects: St
    }) {
      if (!Z.current) return;
      const kt = gt.style;
      kt.setProperty(BSs, `${st}px`), kt.setProperty(USs, `${tt}px`);
      const bt = kA(gt).devicePixelRatio || 1,
        {
          x: Bt,
          y: Xt,
          width: tn,
          height: ln
        } = St.reference,
        an = (Math.round((Bt + tn) * bt) - Math.round(Bt * bt)) / bt,
        pn = (Math.round((Xt + ln) * bt) - Math.round(Xt * bt)) / bt;
      kt.setProperty(xwl, `${an}px`), kt.setProperty(Awl, `${pn}px`);
    }
  }), wwl(gt => ({
    element: pe.current || $k(gt.elements.floating).createElement("div"),
    padding: pe.current ? h : 0,
    offsetParent: "floating"
  }), [h]), {
    name: "transformOrigin",
    fn(gt) {
      const {
          elements: {
            floating: st
          },
          middlewareData: tt,
          placement: St,
          platform: kt,
          rects: bt,
          y: Bt
        } = gt,
        Xt = tX(St),
        tn = Lee(St),
        ln = Que(Xt) === "y",
        an = pe.current,
        pn = typeof s == "function" ? s(Dwl(gt, r, K)) : s;
      let In;
      if (!an && tn && Math.abs(ln ? tt.shift?.x || 0 : tt.shift?.y || 0) <= 1) In = tn === "start" === (ln && kt.isRTL?.(st) === !0) ? "100%" : "0%";else {
        const Ln = ln ? tt.arrow?.x || 0 : tt.arrow?.y || 0,
          Ni = ln ? an?.clientWidth || 0 : an?.clientHeight || 0;
        In = `${Ln + Ni / 2}px`;
      }
      let Nn = Xt === "top" || Xt === "left" ? `calc(100% + ${pn}px)` : `${-pn}px`;
      return Ne && ln && Math.abs(tt.shift?.y || 0) > pn && (Nn = `${bt.reference.y + bt.reference.height / 2 - Bt}px`), st.style.setProperty(Rwl, ln ? `${In} ${Nn}` : `${Nn} ${In}`), {};
    }
  }, Cwl, x), Bl(() => {
    !b && v && v.update({
      referenceElement: null,
      floatingElement: null,
      domReferenceElement: null,
      positionReference: null
    });
  }, [b, v]);
  const je = a4e.useMemo(() => ({
      ancestorScroll: !p,
      elementResize: !p && typeof ResizeObserver < "u",
      layoutShift: !p && typeof IntersectionObserver < "u"
    }), [p]),
    {
      refs: it,
      elements: Ge,
      x: Xe,
      y: Be,
      middlewareData: dt,
      update: et,
      placement: Qe,
      context: lt,
      isPositioned: xe,
      floatingStyles: rt
    } = t({
      rootContext: v,
      open: f ? b : void 0,
      placement: te,
      middleware: ke,
      strategy: i,
      whileElementsMounted: f ? void 0 : (...gt) => L0n(...gt, je),
      nodeId: E,
      externalTree: M
    }),
    {
      sideX: Ue,
      sideY: mt
    } = dt.adaptiveOrigin || Twl,
    at = xe ? i : "fixed",
    Je = a4e.useMemo(() => {
      let gt;
      return xe ? x ? gt = {
        position: at,
        [Ue]: Xe,
        [mt]: Be
      } : gt = {
        ...rt,
        position: at
      } : gt = {
        position: at,
        top: 0,
        left: 0
      }, gt[BSs] = "100vw", gt[USs] = "100vh", xe || (gt.opacity = 0), gt;
    }, [x, at, Ue, Xe, mt, Be, rt, xe]),
    ht = a4e.useRef(null);
  Bl(() => {
    if (!b) return;
    const gt = Y.current,
      st = typeof gt == "function" ? gt() : gt,
      St = (Pwl(st) ? st.current : st) || null || null;
    St !== ht.current && (it.setPositionReference(St), ht.current = St);
  }, [b, it, z, Y]), a4e.useEffect(() => {
    if (!b) return;
    const gt = Y.current;
    typeof gt != "function" && Pwl(gt) && gt.current !== ht.current && (it.setPositionReference(gt.current), ht.current = gt.current);
  }, [b, it, z, Y]), a4e.useEffect(() => {
    if (f && b && Ge.reference && Ge.floating) return L0n(Ge.reference, Ge.floating, et, je);
  }, [f, b, Ge, et, je]);
  const Ot = tX(Qe),
    Tt = Mwl(r, Ot, K),
    Wt = Lee(Qe) || "center",
    Ht = !!dt.hide?.referenceHidden;
  Bl(() => {
    A && b && xe && Ot !== Q && L(Ot);
  }, [A, b, xe, Ot, Q]);
  const Pt = a4e.useMemo(() => ({
      position: "absolute",
      top: dt.arrow?.y,
      left: dt.arrow?.x
    }), [dt.arrow]),
    Kt = dt.arrow?.centerOffset !== 0;
  return a4e.useMemo(() => ({
    positionerStyles: Je,
    arrowStyles: Pt,
    arrowRef: pe,
    arrowUncentered: Kt,
    side: Tt,
    align: Wt,
    physicalSide: Ot,
    anchorHidden: Ht,
    refs: it,
    context: lt,
    isPositioned: xe,
    update: et
  }), [Je, Pt, pe, Kt, Tt, Wt, Ot, Ht, it, lt, xe, et]);
}
function Pwl(e) {
  return e != null && "current" in e;
}
var BSs,
  USs,
  S4t = W({
    "useAnchorPositioning.js"() {
      I(), TZe(), O6(), of(), SDe(), ay(), Dcf(), JU(), glf(), flf(), vlf(), _lf(), O0n(), Uw(), MZe(), BSs = Ewl, USs = Iwl;
    }
  });
import * as Lwl from "./react-runtime/react/esm-index-production.js";
function Nwl() {
  const e = Lwl.useContext(PRi);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>." : G_(59));
  return e;
}
var PRi,
  $Ss = W({
    "SelectPositionerContext.js"() {
      I(), Ey(), PRi = Lwl.createContext(void 0), process.env.NODE_ENV !== "production" && (PRi.displayName = "SelectPositionerContext");
    }
  });
import * as ylf from "./react-runtime/react/esm-index-production.js";
import { jsx as Slf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var H_t,
  h1n = W({
    "InternalBackdrop.js"() {
      I(), H_t = ylf.forwardRef(function (t, n) {
        const {
          cutout: i,
          ...r
        } = t;
        let s;
        if (i) {
          const o = i.getBoundingClientRect();
          s = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${o.left}px ${o.top}px,${o.left}px ${o.bottom}px,${o.right}px ${o.bottom}px,${o.right}px ${o.top}px,${o.left}px ${o.top}px)`;
        }
        return Slf("div", {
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
      }), process.env.NODE_ENV !== "production" && (H_t.displayName = "InternalBackdrop");
    }
  });
function LRi(e, t) {
  e && Object.assign(e.style, t);
}
var HSs,
  WSs = W({
    "utils.js"() {
      I(), HSs = {
        position: "relative",
        maxHeight: "100%",
        overflowX: "hidden",
        overflowY: "auto"
      };
    }
  });
function W_t(e) {
  return e === "starting" ? SSl : BE;
}
var G_t = W({
  "getDisabledMountTransitionStyles.js"() {
    I(), e0(), Lse();
  }
});
function k4t(e, t, {
  styles: n,
  transitionStatus: i,
  props: r,
  refs: s,
  hidden: o,
  inert: a = !1
}) {
  const c = {
    ...n
  };
  return a && (c.pointerEvents = "none"), pp("div", e, {
    state: t,
    ref: s,
    props: [{
      role: "presentation",
      hidden: o,
      style: c
    }, W_t(i), r],
    stateAttributesMapping: SZe
  });
}
var w4t = W({
  "usePositioner.js"() {
    I(), F6(), mp(), G_t();
  }
});
function NRi(e, t) {
  return sCn(e) ? e : t;
}
function Owl(e, t, n) {
  return /hidden|clip/.test(e.getComputedStyle(NRi(t, n)).overflowY);
}
function klf(e) {
  if (typeof document > "u") return !1;
  const t = $k(e);
  return kA(t).innerWidth - t.documentElement.clientWidth > 0;
}
function wlf(e) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
  const n = $k(e),
    i = n.documentElement,
    r = n.body,
    s = NRi(i, r),
    o = s.style.overflowY,
    a = i.style.scrollbarGutter;
  i.style.scrollbarGutter = "stable", s.style.overflowY = "scroll";
  const c = s.offsetWidth;
  s.style.overflowY = "hidden";
  const l = s.offsetWidth;
  return s.style.overflowY = o, i.style.scrollbarGutter = a, c === l;
}
function Clf(e) {
  const t = $k(e),
    n = t.documentElement,
    i = t.body,
    r = NRi(n, i),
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