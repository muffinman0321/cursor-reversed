function CZt(r) {
  const e = XZn(19);
  let a, s, l, u, p, m, b;
  e[0] !== r ? ({
    backdropPassthroughTargetFilter: a,
    onBackdropDismiss: l,
    pointAnchor: u,
    popupId: p,
    popupRole: m,
    "data-component": s,
    ...b
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7]);
  const _ = a3() ?? void 0;
  let k;
  e[8] !== a || e[9] !== s || e[10] !== l || e[11] !== u || e[12] !== p || e[13] !== m || e[14] !== b ? (k = uC(ZLr, {
    backdropPassthroughTargetFilter: a,
    onBackdropDismiss: l,
    pointAnchor: u,
    popupId: p,
    popupRole: m,
    "data-component": s,
    ...b
  }), e[8] = a, e[9] = s, e[10] = l, e[11] = u, e[12] = p, e[13] = m, e[14] = b, e[15] = k) : k = e[15];
  let x;
  return e[16] !== _ || e[17] !== k ? (x = uC(gh.Portal, {
    container: _,
    children: k
  }), e[16] = _, e[17] = k, e[18] = x) : x = e[18], x;
}
i(CZt, "MenuPopupChrome");
function SZt(r) {
  const e = XZn(8);
  let a, s;
  e[0] !== r ? ({
    children: a,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s) : (a = e[1], s = e[2]);
  let l;
  e[3] !== a ? (l = uC(xZt, {
    children: a
  }), e[3] = a, e[4] = l) : l = e[4];
  let u;
  return e[5] !== s || e[6] !== l ? (u = uC(CZt, {
    ...s,
    children: l
  }), e[5] = s, e[6] = l, e[7] = u) : u = e[7], u;
}
i(SZt, "MenuContentRenderer");
function ZLr({
  children: r,
  header: e,
  footer: a,
  "aria-label": s,
  placement: l = "bottom-start",
  offset: u = 4,
  tooltipPlacement: p,
  width: m,
  minWidth: b,
  maxWidth: g,
  maxHeight: _,
  surfaceStyle: k,
  backdrop: x,
  returnFocus: C,
  onKeyDown: E,
  backdropPassthroughTargetFilter: A,
  onBackdropDismiss: $,
  pointAnchor: I,
  popupId: R,
  popupRole: M,
  viewKey: P,
  "data-component": j,
  submenu: L,
  ref: z
}) {
  const {
      isOpen: B,
      lastCloseReasonRef: F,
      lastOpenReasonRef: q,
      allowOutsidePress: H,
      close: Z,
      clearHighlight: V,
      returnFocusOnSelect: K,
      selectionFocusRef: X,
      selectionPopupRef: J
    } = F$("Content"),
    te = YZn(P);
  gbi(() => {
    te.current !== P && (te.current = P, V());
  }, [V, P]);
  const ne = x ?? q.current !== "trigger-hover",
    ie = Bd(),
    W = p ?? (ie === "rtl" ? "left-start" : "right-start"),
    {
      zIndex: oe,
      portalLayerStyles: le
    } = o3("popover", !0),
    Q = KP(l, u, !1),
    ce = L === void 0 ? $q(Obe, LDe, Ybe) : _n(Obe, LDe, Ybe),
    de = oEt(ge => {
      ge.stopPropagation();
      const Ce = document.elementsFromPoint(ge.clientX, ge.clientY).find(Ue => Ue.getAttribute("data-component") !== "menu-backdrop" && (A?.(Ue) ?? !0));
      if ($ !== void 0) {
        let Ue = !1;
        if (JZn(() => {
          Ue = $(ge);
        }), !Ue) return;
        ge.preventDefault();
      } else {
        if (!H(ge.nativeEvent)) return;
        ge.preventDefault(), JZn(() => {
          Z(), F.current = "outside-press";
        });
      }
      if (!Ce) return;
      const Ae = {
          bubbles: !0,
          cancelable: !0,
          view: window,
          clientX: ge.clientX,
          clientY: ge.clientY,
          screenX: ge.screenX,
          screenY: ge.screenY,
          button: ge.button,
          buttons: 0,
          ctrlKey: ge.ctrlKey,
          shiftKey: ge.shiftKey,
          altKey: ge.altKey,
          metaKey: ge.metaKey
        },
        Se = i(() => {
          Ce.isConnected && Ce.dispatchEvent(new MouseEvent("contextmenu", Ae));
        }, "dispatchUnderlyingContextMenu"),
        je = i(() => {
          window.removeEventListener("mouseup", He), window.removeEventListener("blur", je), window.removeEventListener("pointercancel", je);
        }, "removeDeferredOpen"),
        He = i(Ue => {
          Ue.button === 2 && (je(), Se());
        }, "onDeferredMouseUp");
      if ((ge.buttons & 2) !== 0) {
        window.addEventListener("mouseup", He), window.addEventListener("blur", je), window.addEventListener("pointercancel", je);
        return;
      }
      Se();
    }, [H, A, Z, F, $]),
    pe = YZn(null),
    ye = oEt(ge => {
      pe.current = ge, typeof z == "function" ? z(ge) : z != null && (z.current = ge);
    }, [z]),
    ue = oEt(() => {
      if (L !== void 0) return L.returnFocus();
      const ge = X.current,
        we = J.current;
      if (X.current = null, J.current = null, F.current === "item-press" && (C === !1 || K === !1) && ge?.isConnected) return ge;
      if (C !== void 0) return C;
      const Ce = F.current;
      if (Ce === "outside-press" || Ce === "focus-out") return !1;
      if (Ce === "item-press" && K !== void 0) return K;
      if (Ce === "item-press") {
        const Ae = pe.current,
          Se = [Ae, we];
        if (ge?.isConnected && !ZVt(ge, Se)) return ge;
        if (Ae !== null && jjr(Ae.ownerDocument, Se)) return !1;
      }
      return !0;
    }, [F, C, K, X, J, L]);
  return lEt(kbi, {
    children: [ne ? uC(gh.Backdrop, {
      "data-component": "menu-backdrop",
      onClick: $,
      onContextMenu: de,
      ..._n(pZt, oe !== null && mZt(oe - 1))
    }) : null, uC(gh.Positioner, {
      align: Q.align,
      alignOffset: Q.alignOffset,
      anchor: I,
      collisionAvoidance: Q.collisionAvoidance,
      collisionPadding: 12,
      className: ce.className,
      "data-component": "menu-positioner",
      positionMethod: Q.positionMethod,
      side: Q.side,
      sideOffset: Q.sideOffset,
      style: {
        ...ce.style,
        ...le
      },
      children: uC(kZt, {
        ref: ye,
        "aria-label": s,
        "data-component": j,
        "data-submenu": L === void 0 ? void 0 : "",
        dir: ie,
        finalFocus: ue,
        id: R,
        onKeyDown: E,
        role: M,
        width: m,
        minWidth: b,
        maxWidth: g,
        maxHeight: _,
        surfaceStyle: k,
        children: uC(WQ, {
          dismiss: !B,
          children: uC(PDe, {
            placement: W,
            children: lEt(t3, {
              children: [e != null && e !== !1 ? uC(_Zt, {
                children: e
              }) : null, lEt(vZt, {
                children: [r, a != null && a !== !1 ? uC("div", {
                  "data-component": "menu-footer",
                  ..._n(jLr),
                  children: a
                }) : null]
              })]
            })
          })
        })
      })
    })]
  });
}
i(ZLr, "MenuContentPortal");
function EZt(r) {
  const e = xbi(8),
    {
      children: a,
      render: s,
      disabled: l,
      openOnHover: u,
      delay: p,
      closeDelay: m,
      nativeButton: b
    } = r,
    {
      defaultTriggerId: g
    } = F$("DetachedTrigger"),
    _ = b ?? (a === void 0 || typeof a.type != "string" ? !0 : a.type === "button"),
    k = s ?? a;
  let x;
  return e[0] !== m || e[1] !== g || e[2] !== p || e[3] !== l || e[4] !== u || e[5] !== _ || e[6] !== k ? (x = Cbi(gh.Trigger, {
    closeDelay: m,
    delay: p,
    disabled: l,
    id: g,
    nativeButton: _,
    openOnHover: u,
    render: k
  }), e[0] = m, e[1] = g, e[2] = p, e[3] = l, e[4] = u, e[5] = _, e[6] = k, e[7] = x) : x = e[7], x;
}
i(EZt, "MenuDetachedTrigger"), zo(), zo(), g1();
var FDe = {
    titleRow: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-xhr3t",
      kAzted: "ui-pwgvza",
      kLKAdn: "ui-1305i5w",
      kwRFfy: "ui-o6jljq",
      kGO01o: "ui-1ioonqm",
      kZCmMZ: "ui-1d8gtjo",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    },
    trailing: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    },
    dividerVisibility: {
      k1xSpc: "ui-1lliihq ui-h99ass",
      $$css: !0
    }
  },
  eAi = FDe.dividerVisibility;
function ODe(r) {
  const e = QZn(6),
    {
      hideWhenFirst: a,
      scope: s
    } = r,
    l = a === void 0 ? !0 : a,
    u = l ? "suppress-when-first" : "always",
    p = s === "search-menu" || void 0;
  let m;
  e[0] !== l ? (m = _n(CLr, l && FDe.dividerVisibility), e[0] = l, e[1] = m) : m = e[1];
  let b;
  return e[2] !== u || e[3] !== p || e[4] !== m ? (b = eKn("div", {
    "aria-hidden": "true",
    "data-divider-visibility": u,
    "data-search-menu-section-divider": p,
    role: "presentation",
    ...m
  }), e[2] = u, e[3] = p, e[4] = m, e[5] = b) : b = e[5], b;
}
i(ODe, "PopupListSectionDivider");
function e1e(r) {
  const e = QZn(8),
    {
      label: a,
      scope: s,
      trailing: l
    } = r,
    u = `${s}-section-title`;
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = _n(FDe.titleRow, Fy.root), e[0] = p) : p = e[0];
  let m;
  e[1] !== s || e[2] !== l ? (m = l != null ? eKn("span", {
    "data-component": `${s}-section-trailing`,
    ..._n(lZt, FDe.trailing),
    children: l
  }) : null, e[1] = s, e[2] = l, e[3] = m) : m = e[3];
  let b;
  return e[4] !== a || e[5] !== u || e[6] !== m ? (b = Sbi("div", {
    "data-component": u,
    ...p,
    children: [a, m]
  }), e[4] = a, e[5] = u, e[6] = m, e[7] = b) : b = e[7], b;
}
i(e1e, "PopupListSectionTitle");
function AZt(r) {
  const e = uEt(6),
    {
      ref: a,
      section: s
    } = r,
    l = s === void 0 ? !1 : s,
    u = l || void 0;
  let p;
  e[0] !== l ? (p = _n(CLr, l ? eAi : XEi), e[0] = l, e[1] = p) : p = e[1];
  let m;
  return e[2] !== a || e[3] !== u || e[4] !== p ? (m = OX(gh.Separator, {
    ref: a,
    "data-component": "menu-separator",
    "data-menu-section-divider": u,
    orientation: "horizontal",
    ...p
  }), e[2] = a, e[3] = u, e[4] = p, e[5] = m) : m = e[5], m;
}
i(AZt, "MenuSeparatorElement");
function KLr(r) {
  const e = uEt(2);
  let a;
  return e[0] !== r ? (a = OX(AZt, {
    ...r
  }), e[0] = r, e[1] = a) : a = e[1], a;
}
i(KLr, "MenuSeparator");
function XLr(r) {
  const e = uEt(8),
    {
      children: a,
      title: s,
      trailing: l
    } = r;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = OX(AZt, {
    section: !0
  }), e[0] = u) : u = e[0];
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = _n(dZt), e[1] = p) : p = e[1];
  let m;
  e[2] !== s || e[3] !== l ? (m = s != null && s !== !1 ? OX(e1e, {
    label: OX(gh.GroupLabel, {
      ..._n(jDe),
      children: OX("span", {
        children: s
      })
    }),
    scope: "menu",
    trailing: l
  }) : null, e[2] = s, e[3] = l, e[4] = m) : m = e[4];
  let b;
  return e[5] !== a || e[6] !== m ? (b = tKn(Ebi, {
    children: [u, tKn(gh.Group, {
      "data-menu-section": !0,
      ...p,
      children: [m, a]
    })]
  }), e[5] = a, e[6] = m, e[7] = b) : b = e[7], b;
}
i(XLr, "MenuSection"), w1(), zo();
var O$ = {};
Qr(O$, {
  Control: () => mDr,
  Description: () => pDr,
  Error: () => dDr,
  Item: () => hDr,
  Label: () => uDr,
  Root: () => lDr,
  Validity: () => fDr
}), Co(), yc(), Ol();
var tAi = "data-valid",
  nAi = "data-invalid",
  zDe = {
    badInput: !1,
    customError: !1,
    patternMismatch: !1,
    rangeOverflow: !1,
    rangeUnderflow: !1,
    stepMismatch: !1,
    tooLong: !1,
    tooShort: !1,
    typeMismatch: !1,
    valid: null,
    valueMissing: !1
  },
  YLr = {
    valid: null,
    touched: !1,
    dirty: !1,
    filled: !1,
    focused: !1
  },
  rAi = {
    disabled: !1,
    ...YLr
  },
  x3 = {
    valid(r) {
      return r === null ? null : r ? {
        [tAi]: ""
      } : {
        [nAi]: ""
      };
    }
  },
  JLr = {
    invalid: void 0,
    name: void 0,
    validityData: {
      state: zDe,
      errors: [],
      error: "",
      value: "",
      initialValue: null
    },
    setValidityData: ec,
    disabled: void 0,
    setTouched: ec,
    setDirty: ec,
    setFilled: ec,
    setFocused: ec,
    validationMode: "onSubmit",
    shouldValidateOnChange: i(() => !1, "shouldValidateOnChange"),
    state: rAi,
    registerFieldControl: ec,
    validation: {
      getValidationProps: i((r, e = yl) => e, "getValidationProps"),
      inputRef: {
        current: null
      },
      registeredInputs: new Map(),
      registerInput: ec,
      getInputControl: i(() => null, "getInputControl"),
      commit: i(async () => {}, "commit"),
      change: ec
    }
  },
  BDe = rKn.createContext(JLr);
BDe.displayName = "FieldRootContext";
function Bg(r = !0) {
  const e = rKn.useContext(BDe);
  if (e.setValidityData === ec && !r) throw new Error("Base UI: FieldRootContext is missing. Field parts must be placed within <Field.Root>.");
  return e;
}
i(Bg, "useFieldRootContext");
var QLr = iKn.createContext(void 0);
QLr.displayName = "FieldsetRootContext";
function eDr(r = !1) {
  const e = iKn.useContext(QLr);
  if (!e && !r) throw new Error("Base UI: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>.");
  return e;
}
i(eDr, "useFieldsetRootContext");
var tDr = aKn.createContext({
  elementRef: {
    current: null
  },
  formRef: {
    current: {
      fields: new Map()
    }
  },
  errors: {},
  clearErrors: ec,
  validationMode: "onSubmit",
  submitCountRef: {
    current: 0
  }
});
tDr.displayName = "FormContext";
function g8() {
  return aKn.useContext(tDr);
}
i(g8, "useFormContext"), yc(), b1(), Xm();
var TZt = oKn.createContext({
  controlId: void 0,
  registerControlId: ec,
  resetControlId: ec,
  labelId: void 0,
  setLabelId: ec,
  messageIds: [],
  setMessageIds: ec,
  getDescriptionProps: i(r => r, "getDescriptionProps")
});
TZt.displayName = "LabelableContext";
function Ky() {
  return oKn.useContext(TZt);
}
i(Ky, "useLabelableContext");
var $Zt = i(function (e) {
  const a = um(),
    [s, l] = Lpe.useState(a),
    [u, p] = Lpe.useState(),
    [m, b] = Lpe.useState([]),
    g = s === void 0 ? a : s,
    _ = Km(() => new Map()),
    {
      messageIds: k
    } = Ky(),
    x = Hr(($, I) => {
      const R = _.current;
      I === void 0 ? R.delete($) : R.set($, I), l(M => {
        if (R.size === 0) return M;
        let P;
        for (const j of R.values()) {
          if (j === M) return M;
          P === void 0 && (P = j);
        }
        return P;
      });
    }),
    C = Hr(() => {
      _.current.size === 0 && l(a);
    }),
    E = Lpe.useCallback($ => {
      const I = $["aria-describedby"] ? $["aria-describedby"].split(" ") : [];
      return I.push(...k, ...m), {
        ...$,
        "aria-describedby": Array.from(new Set(I)).join(" ") || void 0
      };
    }, [k, m]),
    A = Lpe.useMemo(() => ({
      controlId: g,
      registerControlId: x,
      resetControlId: C,
      labelId: u,
      setLabelId: p,
      messageIds: m,
      setMessageIds: b,
      getDescriptionProps: E
    }), [g, x, C, u, p, m, b, E]);
  return $bi(TZt.Provider, {
    value: A,
    children: e.children
  });
}, "LabelableProvider");
$Zt.displayName = "LabelableProvider", Co(), Xm();
function qDe(r, e, a, s = !0, l) {
  const [u, p] = Ibi.useState(),
    m = um(l ? `${l}-label` : void 0),
    b = r ?? e ?? u;
  return Lr(() => {
    const g = r || e || !s ? void 0 : nDr(a.current, m);
    u !== g && p(g);
  }), b;
}
i(qDe, "useAriaLabelledBy");
function nDr(r, e) {
  const a = rDr(r);
  if (a) return !a.id && e && (a.id = e), a.id || void 0;
}
i(nDr, "getAriaLabelledBy");
function rDr(r) {
  if (!r) return;
  const e = r.parentElement;
  if (e && e.tagName === "LABEL") return e;
  const a = r.id;
  if (a) {
    const l = r.nextElementSibling;
    if (l && l.htmlFor === a) return l;
  }
  const s = r.labels;
  return s && s[0];
}
i(rDr, "findAssociatedLabel"), Co(), yc(), b1(), Xm();
function z$(r = {}) {
  const {
      id: e,
      enabled: a = !0
    } = r,
    {
      controlId: s,
      registerControlId: l,
      resetControlId: u
    } = Ky(),
    p = um(),
    m = Km(() => Symbol()),
    b = sKn.useRef(!1),
    g = sKn.useRef(!1),
    _ = Hr(() => {
      !b.current || l === ec || (b.current = !1, l(m.current, void 0));
    });
  return Lr(() => {
    if (!a || l === ec) {
      _();
      return;
    }
    let k;
    if (e !== void 0) g.current = !0, k = e;else if (g.current) k = p;else {
      u();
      return;
    }
    if (k === void 0) {
      _();
      return;
    }
    b.current = !0, l(m.current, k);
  }, [e, a, l, u, p, m, _]), Lr(() => _, [_]), (a ? s : void 0) ?? e ?? p;
}
i(z$, "useLabelableId"), ou(), Gp(), yc(), Co(), Xm();
function IZt(r, e) {
  const a = um(r);
  return Lr(() => (e(a), () => {
    e(s => s === a ? void 0 : s);
  }), [a, e]), a;
}
i(IZt, "useRegisteredLabelId");
function UDe(r = {}) {
  const {
      id: e,
      fallbackControlId: a,
      native: s = !1,
      setLabelId: l,
      focusControl: u
    } = r,
    {
      controlId: p,
      setLabelId: m
    } = Ky(),
    b = Hr(C => {
      m(C), l?.(C);
    }),
    g = IZt(e, b),
    _ = p ?? a;
  function k(C) {
    if (u) {
      u(C, _);
      return;
    }
    if (!_) return;
    const E = wc(C.currentTarget).getElementById(_);
    bc(E) && iDr(E);
  }
  i(k, "focusControl");
  function x(C) {
    Mf(C.nativeEvent)?.closest("button,input,select,textarea") || (!C.defaultPrevented && C.detail > 1 && C.preventDefault(), !s && k(C));
  }
  return i(x, "handleInteraction"), s ? {
    id: g,
    htmlFor: _,
    onMouseDown: x
  } : {
    id: g,
    onClick: x,
    onPointerDown(C) {
      C.preventDefault();
    }
  };
}
i(UDe, "useLabel");
function iDr(r) {
  r.focus({
    focusVisible: !0
  });
}
i(iDr, "focusElementWithVisible"), Gi(), Ol(), yc(), b1(), X_();
function t1e(r, e) {
  return {
    ...r,
    state: {
      ...r.state,
      valid: !e && r.state.valid
    }
  };
}
i(t1e, "getCombinedFieldValidityData");
var NZt = Object.keys(zDe);
function aDr(r, e) {
  return r.matches(":disabled") ? !1 : !e || r.form === e ? !0 : r.form === null && !r.hasAttribute("form");
}
i(aDr, "isEligibleInput");
function RZt(r, e) {
  let a = null;
  for (const s of r.keys()) if (aDr(s, e)) {
    if (!s.validity.valid) return s;
    a ?? (a = s);
  }
  return a;
}
i(RZt, "findRepresentativeInput");
function MZt(r) {
  return {
    ...zDe,
    valid: !r,
    customError: r
  };
}
i(MZt, "makeState");
function GDe(r) {
  return r && r.validationMessage ? [r.validationMessage] : [];
}
i(GDe, "getNativeErrors");
function oDr(r) {
  const {
      elementRef: e,
      formRef: a
    } = g8(),
    {
      setValidityData: s,
      validate: l,
      validityData: u,
      validationDebounceTime: p,
      invalid: m,
      markedDirtyRef: b,
      state: g,
      shouldValidateOnChange: _,
      validationMode: k,
      registeredFieldIdRef: x
    } = r,
    {
      controlId: C,
      getDescriptionProps: E
    } = Ky(),
    A = ef(),
    $ = zX.useRef(null),
    I = Km(() => new Map()).current,
    R = zX.useRef(0),
    M = zX.useRef(null),
    P = zX.useCallback((F, q) => (I.set(F, q), () => {
      I.delete(F);
    }), [I]),
    j = Hr(() => {
      const F = RZt(I, e.current);
      return F && I.get(F)?.controlRef.current || null;
    }),
    L = Hr(async (F, q = !1) => {
      R.current += 1;
      const H = R.current;
      function Z(ce, de = m) {
        const pe = x.current ?? C;
        if (pe == null) return;
        const ye = a.current.fields.get(pe);
        if (!ye) return;
        const ue = t1e(ce, de);
        a.current.fields.set(pe, {
          ...ye,
          validityData: ue
        });
      }
      i(Z, "updateRegisteredFieldValidity");
      function V(ce, de) {
        const pe = ce.valid === !1 ? de : [];
        return {
          value: F,
          state: ce,
          error: pe[0] ?? "",
          errors: pe,
          initialValue: u.initialValue
        };
      }
      i(V, "makeValidityData");
      function K(ce, de) {
        const pe = ce.validity.customError ? ce.validationMessage : "",
          ye = de.replace(/\r\n?/g, `
`);
        ce.setCustomValidity(ye), M.current = [ce, ye, pe];
      }
      i(K, "setCustomValidity");
      function X() {
        const ce = M.current;
        M.current = null, ce && (!ce[0].willValidate || ce[0].validationMessage === ce[1]) && ce[0].setCustomValidity(ce[2]);
      }
      i(X, "clearCustomValidity");
      function J(ce, de, pe) {
        const ye = V(ce, de);
        Z(ye, pe), s(ye);
      }
      i(J, "publish");
      function te(ce) {
        const de = NZt.reduce((ye, ue) => (ye[ue] = ce.validity[ue], ye), {});
        let pe = !1;
        for (const ye of NZt) if (ye !== "valid") {
          if (ye === "valueMissing" && de[ye]) pe = !0;else if (de[ye]) return de;
        }
        return pe && !b.current && (de.valid = !0, de.valueMissing = !1), de;
      }
      i(te, "getState");
      function ne() {
        return I.size > 0 ? RZt(I, e.current) : $.current;
      }
      i(ne, "resolveRepresentativeInput");
      let ie = ne();
      function W() {
        return ie = ne(), ie?.willValidate ? te(ie) : MZt(!1);
      }
      if (i(W, "refreshState"), q) {
        if (g.valid !== !1 || !ie) return;
        if (!ie.validity.valueMissing) {
          X();
          const ce = ne(),
            de = ce?.validity.customError ? GDe(ce) : [];
          J(MZt(de.length > 0), de, !1);
          return;
        }
        for (const ce of NZt) if (ce !== "valid" && ce !== "valueMissing" && ce !== "customError" && ie.validity[ce]) return;
      }
      A.clear(), X();
      let oe = W(),
        le = GDe(ie);
      const Q = _();
      if (le.length === 0 || Q) {
        const ce = Array.from(a.current.fields.values()).reduce((ye, ue) => (ue.name && (ye[ue.name] = ue.getValue()), ye), {}),
          de = l(F, ce);
        let pe;
        if (typeof de == "object" && de !== null && "then" in de) {
          if (oe.valid === !1 ? J(oe, le) : (k === "onSubmit" || !u.state.customError) && (oe.valid = null, J(oe, le)), pe = await de, H !== R.current) return;
          oe = W();
        } else pe = de;
        le = pe ? [].concat(pe).filter(Boolean) : [], le.length > 0 ? (oe.valid = !1, oe.customError = !0, ie?.willValidate && K(ie, le.join(`
`))) : le = GDe(ie);
      }
      J(oe, le);
    }),
    z = Hr((F, q = !1) => {
      if (A.clear(), R.current += 1, q) return;
      const H = _();
      H && F !== "" && p ? A.start(p, () => {
        L(F);
      }) : L(F, !H);
    }),
    B = zX.useCallback((F, q = {}) => Xh(E(q), g.valid === !1 && !g.disabled && !F ? {
      "aria-invalid": !0
    } : yl), [E, g.disabled, g.valid]);
  return zX.useMemo(() => ({
    getValidationProps: B,
    inputRef: $,
    registeredInputs: I,
    registerInput: P,
    getInputControl: j,
    commit: L,
    change: z
  }), [B, I, P, j, L, z]);
}
i(oDr, "useFieldValidation"), Co(), yc();
function sDr(r) {
  const {
      change: e,
      commit: a,
      invalid: s,
      markedDirtyRef: l,
      name: u,
      setRegisteredFieldName: p,
      registeredFieldIdRef: m,
      setValidityData: b,
      validityData: g
    } = r,
    {
      formRef: _
    } = g8(),
    k = pEt.useRef(null),
    x = pEt.useRef(null),
    C = pEt.useRef(!1),
    E = Hr(() => {
      const j = x.current;
      if (j) return j.getValue ? j.getValue() : j.value;
    });
  function A(j) {
    return j.value === void 0 ? E() : j.value;
  }
  i(A, "getRegistrationValue");
  const $ = Hr(() => {
    const j = x.current;
    if (l.current = !0, !j) {
      a(g.value);
      return;
    }
    a(A(j));
  });
  function I() {
    const j = x.current;
    !j || !j.id || _.current.fields.set(j.id, {
      getValue: E,
      name: u ?? j.name,
      controlRef: j.controlRef,
      validityData: t1e(g, s),
      validate: $
    });
  }
  i(I, "refreshRegistration");
  function R(j = x.current?.id) {
    j && _.current.fields.delete(j);
  }
  i(R, "deleteRegistration");
  function M(j) {
    if (C.current) return;
    C.current = !0;
    const L = A(j);
    b(z => z.initialValue === L ? z : {
      ...z,
      initialValue: L
    });
  }
  i(M, "captureInitialValue"), Lr(() => {
    const j = x.current;
    !j || !j.id || (p(u ? void 0 : j.name), _.current.fields.set(j.id, {
      getValue: E,
      name: u ?? j.name,
      controlRef: j.controlRef,
      validityData: t1e(g, s),
      validate: $
    }));
  }, [_, E, s, u, p, $, g]), Lr(() => {
    const j = _.current.fields;
    return () => {
      const L = x.current?.id;
      L && j.delete(L);
    };
  }, [_]);
  const P = Hr((j, L) => {
    if (!L) {
      k.current === j && (k.current = null, e(void 0, !0), R(), x.current = null, p(void 0), m.current = void 0);
      return;
    }
    const z = x.current?.id,
      B = k.current;
    B && B !== j && e(void 0, !0), k.current = j, x.current = L, u || p(L.name), m.current = L.id, z && z !== L.id && R(z), M(L), I();
  });
  return [$, P];
}
i(sDr, "useFieldControlRegistration");
var cDr = Ok.forwardRef(i(function (e, a) {
  const {
      errors: s,
      validationMode: l,
      submitCountRef: u
    } = g8(),
    {
      render: p,
      className: m,
      validate: b,
      validationDebounceTime: g = 0,
      validationMode: _ = l,
      name: k,
      disabled: x = !1,
      invalid: C,
      dirty: E,
      touched: A,
      actionsRef: $,
      style: I,
      ...R
    } = e,
    M = eDr(!0)?.disabled,
    P = Hr(b || (() => null)),
    j = M || x,
    [L, z] = Ok.useState(!1),
    [B, F] = Ok.useState(!1),
    [q, H] = Ok.useState(!1),
    [Z, V] = Ok.useState(!1),
    K = E ?? B,
    X = A ?? L,
    J = Ok.useRef(K),
    te = Ok.useRef(void 0),
    [ne, ie] = Ok.useState(),
    W = k ?? ne;
  Lr(() => {
    E !== void 0 && (J.current = E);
  }, [E]);
  const oe = Hr(Ue => {
      E === void 0 && (Ue && (J.current = !0), F(Ue));
    }),
    le = Hr(Ue => {
      A === void 0 && z(Ue);
    }),
    Q = Hr(() => _ === "onChange" || _ === "onSubmit" && u.current > 0),
    ce = W && Object.hasOwn(s, W) ? s[W] : null,
    de = !!(Array.isArray(ce) ? ce.length : ce),
    pe = C === !0 || de,
    [ye, ue] = Ok.useState({
      state: zDe,
      error: "",
      errors: [],
      value: null,
      initialValue: null
    }),
    ge = !pe && (j ? null : ye.state.valid),
    we = Ok.useMemo(() => ({
      disabled: j,
      touched: X,
      dirty: K,
      valid: ge,
      filled: q,
      focused: Z
    }), [j, X, K, ge, q, Z]),
    Ce = oDr({
      setValidityData: ue,
      validate: P,
      validityData: ye,
      validationDebounceTime: g,
      invalid: pe,
      markedDirtyRef: J,
      state: we,
      shouldValidateOnChange: Q,
      validationMode: _,
      registeredFieldIdRef: te
    }),
    [Ae, Se] = sDr({
      change: Ce.change,
      commit: Ce.commit,
      invalid: pe,
      markedDirtyRef: J,
      name: k,
      setRegisteredFieldName: ie,
      registeredFieldIdRef: te,
      setValidityData: ue,
      validityData: ye
    });
  Ok.useImperativeHandle($, () => ({
    validate: Ae
  }), [Ae]);
  const je = Ok.useMemo(() => ({
      invalid: pe,
      name: W,
      validityData: ye,
      setValidityData: ue,
      disabled: j,
      setTouched: le,
      setDirty: oe,
      setFilled: H,
      setFocused: V,
      validationMode: _,
      shouldValidateOnChange: Q,
      state: we,
      registerFieldControl: Se,
      validation: Ce
    }), [pe, W, ye, j, le, oe, H, V, _, Q, we, Se, Ce]),
    He = Ui("div", e, {
      ref: a,
      state: we,
      props: R,
      stateAttributesMapping: x3
    });
  return mEt(BDe.Provider, {
    value: je,
    children: He
  });
}, "FieldRootInner"));
cDr.displayName = "FieldRootInner";
var lDr = Ok.forwardRef(i(function (e, a) {
  return mEt($Zt, {
    children: mEt(cDr, {
      ...e,
      ref: a
    })
  });
}, "FieldRoot"));
lDr.displayName = "FieldRoot", UY(), zY(), Gi();
var PZt = cKn.createContext({
  disabled: !1
});
PZt.displayName = "FieldItemContext";
function n1e() {
  return cKn.useContext(PZt);
}
i(n1e, "useFieldItemContext");
var uDr = fEt.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      id: p,
      nativeLabel: m = !0,
      ...b
    } = e,
    g = Bg(!1),
    _ = n1e(),
    {
      labelId: k
    } = Ky(),
    x = {
      ...g.state,
      disabled: g.disabled || _.disabled
    },
    C = fEt.useRef(null),
    E = UDe({
      id: k ?? p,
      native: m
    });
  return fEt.useEffect(() => {
    if (!C.current) return;
    const $ = C.current.tagName === "LABEL";
    if (m) {
      if (!$) {
        const I = MS.captureOwnerStack?.() || "";
        OS(`<Field.Label> expected a <label> element because the \`nativeLabel\` prop is true. Rendering a non-<label> disables native label association, so \`htmlFor\` will not work. Use a real <label> in the \`render\` prop, or set \`nativeLabel\` to \`false\`.${I}`);
      }
    } else if ($) {
      const I = MS.captureOwnerStack?.() || "";
      OS(`<Field.Label> expected a non-<label> element because the \`nativeLabel\` prop is false. Rendering a <label> assumes native label behavior while Base UI treats it as non-native, which can cause unexpected pointer behavior. Use a non-<label> in the \`render\` prop, or set \`nativeLabel\` to \`true\`.${I}`);
    }
  }, [m]), Ui("label", e, {
    ref: [a, C],
    state: x,
    props: [E, b],
    stateAttributesMapping: x3
  });
}, "FieldLabel"));
uDr.displayName = "FieldLabel", Co(), Gi(), Xm();
var iAi = {
    ...x3,
    ...lv
  },
  dDr = OTe.forwardRef(i(function (e, a) {
    const {
        render: s,
        id: l,
        className: u,
        match: p,
        style: m,
        ...b
      } = e,
      g = um(l),
      {
        validityData: _,
        state: k,
        name: x
      } = Bg(!1),
      {
        setMessageIds: C
      } = Ky(),
      {
        errors: E
      } = g8(),
      A = x && Object.hasOwn(E, x) ? E[x] : null,
      $ = !!(Array.isArray(A) ? A.length : A),
      I = typeof p == "string";
    let R = !1;
    p === !0 ? R = !0 : k.disabled ? R = !1 : I ? R = !!_.state[p] : R = $ || _.state.valid === !1;
    const {
      mounted: M,
      transitionStatus: P,
      setMounted: j
    } = xw(R);
    Lr(() => {
      if (!(!R || !g)) return C(J => J.concat(g)), () => {
        C(J => J.filter(te => te !== g));
      };
    }, [R, g, C]);
    const L = OTe.useRef(null),
      [z, B] = OTe.useState(null),
      [F, q] = OTe.useState(null);
    let H = _.error;
    !I && $ ? H = A : _.errors.length > 1 && (H = _.errors);
    let Z = H;
    Array.isArray(H) && (Z = H.length > 1 ? lKn("ul", {
      children: H.map(J => lKn("li", {
        children: J
      }, J))
    }) : H[0]);
    const V = Array.isArray(H) ? JSON.stringify(H) : H;
    R && V !== F && (q(V), B(Z)), jb({
      open: R,
      ref: L,
      onComplete() {
        R || j(!1);
      }
    });
    const K = {
        ...k,
        transitionStatus: P
      },
      X = Ui("div", e, {
        ref: [a, L],
        state: K,
        props: [{
          id: g,
          children: R ? Z : z
        }, b],
        stateAttributesMapping: iAi,
        enabled: M
      });
    return M ? X : null;
  }, "FieldError"));
dDr.displayName = "FieldError", Co(), Xm(), Gi();
var pDr = Nbi.forwardRef(i(function (e, a) {
  const {
      render: s,
      id: l,
      className: u,
      style: p,
      ...m
    } = e,
    b = um(l),
    g = Bg(!1),
    _ = n1e(),
    {
      setMessageIds: k
    } = Ky(),
    x = {
      ...g.state,
      disabled: g.disabled || _.disabled
    };
  return Lr(() => {
    if (b) return k(E => E.concat(b)), () => {
      k(E => E.filter(A => A !== b));
    };
  }, [b, k]), Ui("p", e, {
    ref: a,
    state: x,
    props: [{
      id: b
    }, m],
    stateAttributesMapping: x3
  });
}, "FieldDescription"));
pDr.displayName = "FieldDescription", OT(), Co(), Gp(), yc(), Co(), b1();
function XQ(r, e, a, s, l = !0, u) {
  const {
      registerFieldControl: p
    } = Bg(),
    m = Km(() => Symbol());
  Lr(() => {
    const b = m.current;
    if (!l) {
      p(b, void 0);
      return;
    }
    p(b, {
      controlRef: r,
      getValue: s,
      id: e,
      name: u,
      value: a
    });
  }, [r, l, s, e, u, p, m, a]), Lr(() => {
    const b = m.current;
    return () => {
      p(b, void 0);
    };
  }, [p, m]);
}
i(XQ, "useRegisterFieldControl"), Gi(), Hc(), tc();
var mDr = uKn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      id: u,
      name: p,
      value: m,
      disabled: b = !1,
      onValueChange: g,
      defaultValue: _,
      autoFocus: k = !1,
      style: x,
      ...C
    } = e,
    {
      state: E,
      name: A,
      disabled: $,
      setTouched: I,
      setDirty: R,
      validityData: M,
      setFocused: P,
      setFilled: j,
      validationMode: L,
      validation: z
    } = Bg(),
    {
      clearErrors: B,
      elementRef: F,
      submitCountRef: q
    } = g8(),
    H = $ || b,
    Z = A ?? p,
    V = {
      ...E,
      disabled: H
    },
    {
      labelId: K
    } = Ky(),
    X = z$({
      id: u
    }),
    [J] = c3({
      controlled: m,
      default: _,
      name: "FieldControl",
      state: "value"
    }),
    te = m !== void 0,
    ne = te ? J : void 0,
    ie = ne == null ? void 0 : String(ne),
    W = Hr(() => z.inputRef.current?.value);
  XQ(z.inputRef, X, ie, W, !H, p), Lr(() => {
    const ce = ie ?? z.inputRef.current?.value;
    ce !== void 0 && j(ce !== "");
  }, [ie, z.inputRef, j]), r6(ie, () => {
    ie !== void 0 && (B(Z), R(ie !== (M.initialValue ?? "")), z.change(ie));
  });
  const oe = uKn.useRef(null),
    le = ef();
  return Lr(() => {
    k && oe.current === P0(wc(oe.current)) && P(!0);
  }, [k, P]), Ui("input", e, {
    ref: [a, oe],
    state: V,
    props: [{
      id: X,
      disabled: H,
      name: Z,
      ref: z.inputRef,
      "aria-labelledby": K,
      autoFocus: k,
      ...(te ? {
        value: ne
      } : {
        defaultValue: _
      }),
      onChange(ce) {
        const de = ce.currentTarget.value,
          pe = Yi(fr.none, ce.nativeEvent);
        g?.(de, pe), !te && (R(de !== (M.initialValue ?? "")), j(de !== ""), !ce.nativeEvent.defaultPrevented && !pe.isCanceled && (B(Z), z.change(de)));
      },
      onFocus() {
        P(!0);
      },
      onBlur(ce) {
        if (I(!0), P(!1), L === "onBlur") {
          const de = ce.currentTarget.value;
          z.commit(de), te && queueMicrotask(() => {
            const pe = z.inputRef.current?.value;
            pe !== void 0 && pe !== de && pe !== (M.initialValue ?? "") && z.commit(pe);
          });
        }
      },
      onKeyDown(ce) {
        if (ce.currentTarget.tagName === "INPUT" && ce.key === "Enter") {
          I(!0);
          const de = ce.currentTarget.value,
            pe = ce.currentTarget.form;
          if (pe && pe === F.current && !ce.defaultPrevented) {
            const ye = ce.currentTarget,
              ue = q.current;
            le.start(0, () => {
              q.current === ue && z.commit(ye.value);
            });
          } else z.commit(de);
        }
      }
    }, C, ce => z.getValidationProps(H, ce)],
    stateAttributesMapping: x3
  });
}, "FieldControl"));
mDr.displayName = "FieldControl";
var fDr = i(function (e) {
  const {
      children: a
    } = e,
    {
      validityData: s,
      invalid: l
    } = Bg(!1),
    u = hEt.useMemo(() => t1e(s, l), [s, l]),
    p = u.state.valid === !1,
    {
      transitionStatus: m
    } = xw(p),
    b = hEt.useMemo(() => ({
      ...u,
      validity: u.state,
      transitionStatus: m
    }), [u, m]);
  return Rbi(hEt.Fragment, {
    children: a(b)
  });
}, "FieldValidity");
fDr.displayName = "FieldValidity", Gi();
var hDr = dKn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      disabled: p = !1,
      ...m
    } = e,
    {
      state: b,
      disabled: g
    } = Bg(!1),
    _ = g || p,
    k = {
      ...b,
      disabled: _
    },
    x = dKn.useMemo(() => ({
      disabled: _
    }), [_]),
    C = Ui("div", e, {
      ref: a,
      state: k,
      props: m,
      stateAttributesMapping: x3
    });
  return pKn($Zt, {
    children: pKn(PZt.Provider, {
      value: x,
      children: C
    })
  });
}, "FieldItem"));
hDr.displayName = "FieldItem";
var gDr = Tbi.forwardRef(i(function (e, a) {
  return Mbi(O$.Control, {
    ref: a,
    ...e
  });
}, "Input"));
gDr.displayName = "Input", w1(), Li();
var bDr = Obi(void 0);
function yDr() {
  return zbi(bDr);
}
i(yDr, "useOptionalFieldState");