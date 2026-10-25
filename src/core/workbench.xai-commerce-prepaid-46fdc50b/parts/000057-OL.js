function OL({
  edge: e,
  walletTtlMs: t = 15e3,
  mintIdempotencyKey: r = a(() => crypto.randomUUID(), "mintIdempotencyKey"),
  onBackgroundError: o
}) {
  const n = new _L({
    queryCache: new iy({
      onError(g, x) {
        x.state.data !== void 0 && o?.(Error.isError(g) ? g : new Error(String(g), {
          cause: g
        }));
      }
    }),
    defaultOptions: {
      queries: {
        staleTime: t,
        gcTime: 2 * t,
        retry: !1
      }
    }
  });
  n.mount();
  const i = {
    queryKey: ii(),
    queryFn: a(() => e.getWallet(), "queryFn")
  };
  function c() {
    return n.invalidateQueries({
      queryKey: ii()
    });
  }
  a(c, "invalidateWallet");
  function s() {
    return n.refetchQueries({
      queryKey: ii()
    });
  }
  a(s, "refetchWallet");
  const m = new Map(),
    l = new Map();
  function u(g) {
    return `${g.currencyCode}:${g.unitMicros}`;
  }
  a(u, "amountKey");
  function d(g, x) {
    const v = u(x),
      w = g.get(v);
    if (w !== void 0) return w;
    const y = r();
    return g.set(v, y), y;
  }
  a(d, "attemptKey");
  function p(g) {
    n.setQueryData(ii(), x => x === void 0 ? x : {
      ...x,
      autoTopUp: g
    });
  }
  a(p, "writeRuleIntoCache");
  async function h(g) {
    const x = d(m, g),
      v = await e.topUp({
        amount: g,
        idempotencyKey: x
      });
    return m.delete(u(g)), v.kind !== "failed" && (await s()), v;
  }
  a(h, "topUp");
  async function f(g) {
    const x = await e.setAutoTopUpRule(g);
    return p(x), await s(), x;
  }
  return a(f, "setAutoTopUpRule"), {
    capabilities: e.capabilities,
    fetchWallet() {
      return n.fetchQuery(i);
    },
    peekWallet() {
      return n.getQueryData(ii());
    },
    prefetchWallet() {
      return n.prefetchQuery(i);
    },
    observeWallet() {
      return cy(n, i);
    },
    invalidateWallet: c,
    topUp: h,
    async startInlineTopUp(g, x = {}) {
      if (e.startInlineTopUp === void 0) throw new Error("This prepaid edge cannot collect a payment method inline");
      const v = d(l, g),
        w = await e.startInlineTopUp({
          amount: g,
          idempotencyKey: v,
          ...x
        });
      return l.delete(u(g)), w;
    },
    setAutoTopUpRule: f,
    async setMonthlySpendLimit(g) {
      if (e.setMonthlySpendLimit === void 0) throw new Error("This prepaid edge has no monthly spend limit");
      const x = await e.setMonthlySpendLimit(g);
      return n.setQueryData(ii(), v => v === void 0 ? v : {
        ...v,
        monthlySpendLimit: x
      }), await s(), x;
    },
    async syncPaymentInfo() {
      e.syncPaymentInfo !== void 0 && (await e.syncPaymentInfo(), await s());
    },
    async submit({
      rule: g,
      amount: x
    }) {
      let v;
      if (g !== void 0 && (v = await f(g)), x === null) return v === void 0 ? {
        kind: "nothing"
      } : {
        kind: "rule-saved",
        rule: v
      };
      const w = await h(x);
      return {
        kind: "top-up",
        rule: v === void 0 ? n.getQueryData(ii())?.autoTopUp ?? null : v,
        outcome: w
      };
    },
    dispose() {
      n.clear(), n.unmount();
    }
  };
}
a(OL, "createPrepaidClient"), xr(), Tr(), Hn();
var Wo = {};
Yr(Wo, {
  Backdrop: () => GQ,
  Close: () => KQ,
  Description: () => WQ,
  Handle: () => zL,
  Popup: () => tJ,
  Portal: () => rJ,
  Root: () => aJ,
  Title: () => cJ,
  Trigger: () => sJ,
  Viewport: () => iJ,
  createHandle: () => GL
}), ur();
var DL = Zk.createContext(void 0);
function Qn(e) {
  const t = Zk.useContext(DL);
  if (!e && t === void 0) throw new Error(zt(27));
  return t;
}
a(Qn, "useDialogRootContext"), ot(), Lr();
var GQ = q7.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      forceRender: c = !1,
      ...s
    } = t,
    m = Qn(),
    l = m.useState("open"),
    u = m.useState("nested"),
    d = m.useState("mounted"),
    p = m.useState("transitionStatus");
  return et("div", t, {
    state: {
      open: l,
      transitionStatus: p
    },
    ref: [m.context.backdropRef, r],
    stateAttributesMapping: E0,
    props: [{
      role: "presentation",
      hidden: !d,
      style: {
        userSelect: "none",
        WebkitUserSelect: "none"
      }
    }, s],
    enabled: c || !u
  });
}, "DialogBackdrop"));
ot(), qa(), Xt(), Yt();
var KQ = Z7.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      disabled: c = !1,
      nativeButton: s = !0,
      ...m
    } = t,
    l = Qn(),
    u = l.useState("open"),
    {
      getButtonProps: d,
      buttonRef: p
    } = pn({
      disabled: c,
      native: s
    }),
    h = {
      disabled: c
    };
  function f(g) {
    u && l.setOpen(!1, We(Ee.closePress, g.nativeEvent));
  }
  return a(f, "handleClick"), et("button", t, {
    state: h,
    ref: [r, p],
    props: [{
      onClick: f
    }, m, d]
  });
}, "DialogClose"));
ot(), Kn();
var WQ = Q7.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      id: c,
      ...s
    } = t,
    m = Qn(),
    l = fn(c);
  return m.useSyncedValueWithCleanup("descriptionElementId", l), et("p", t, {
    ref: r,
    props: [{
      id: l
    }, s]
  });
}, "DialogDescription"));
zo(), ot(), ur();
var LL = Qk.createContext(void 0);
function sy() {
  const e = Qk.useContext(LL);
  if (e === void 0) throw new Error(zt(26));
  return e;
}
a(sy, "useDialogPortalContext"), gn();
var $Q = "ArrowUp",
  YQ = "ArrowDown",
  XQ = "ArrowLeft",
  qQ = "ArrowRight",
  ZQ = "Home",
  QQ = "End",
  FL = new Set([$Q, YQ, XQ, qQ, ZQ, QQ]);
oi();
var JQ = "--nested-dialogs";
dn(), Lr(), Lr();
var $se = _m.open,
  Yse = _m.closed,
  Xse = _m.startingStyle,
  qse = _m.endingStyle,
  eJ = "data-nested-dialog-open",
  VL = {
    ...ga,
    ...jo,
    nestedDialogOpen(e) {
      return e ? {
        [eJ]: ""
      } : null;
    }
  },
  tJ = J7.forwardRef(a(function (t, r) {
    const {
        render: o,
        className: n,
        style: i,
        finalFocus: c,
        initialFocus: s,
        ...m
      } = t,
      l = Qn(),
      u = l.useState("descriptionElementId"),
      d = l.useState("disablePointerDismissal"),
      p = l.useState("floatingRootContext"),
      h = l.useState("popupProps"),
      f = l.useState("modal"),
      g = l.useState("mounted"),
      x = l.useState("nested"),
      v = l.useState("nestedOpenDialogCount"),
      w = l.useState("open"),
      y = l.useState("openMethod"),
      b = l.useState("titleElementId"),
      C = l.useState("transitionStatus"),
      I = l.useState("role"),
      E = p.useState("floatingId");
    sy(), Ho({
      open: w,
      ref: l.context.popupRef,
      onComplete() {
        w && l.context.onOpenChangeComplete?.(!0);
      }
    });
    const S = s === void 0 ? g_(l.context.popupRef) : s,
      T = v > 0,
      k = l.useStateSetter("popupElement"),
      M = et("div", t, {
        state: {
          open: w,
          nested: x,
          transitionStatus: C,
          nestedDialogOpen: T
        },
        props: [h, {
          id: E,
          "aria-labelledby": b,
          "aria-describedby": u,
          role: I,
          ...xp,
          hidden: !g,
          onKeyDown(R) {
            FL.has(R.key) && R.stopPropagation();
          },
          style: {
            [JQ]: v
          }
        }, m],
        ref: [r, l.context.popupRef, k],
        stateAttributesMapping: VL
      });
    return eW(sp, {
      context: p,
      openInteractionType: y,
      disabled: !g,
      closeOnFocusOut: !d,
      initialFocus: S,
      returnFocus: c,
      modal: f !== !1,
      restoreFocus: "popup",
      children: M
    });
  }, "DialogPopup"));
Yv(), zo(), Xv();
var rJ = tW.forwardRef(a(function (t, r) {
  const {
      keepMounted: o = !1,
      ...n
    } = t,
    i = Qn(),
    c = i.useState("mounted"),
    s = i.useState("modal"),
    m = i.useState("open");
  return c || o ? Jk(LL.Provider, {
    value: o,
    children: rW(ap, {
      ref: r,
      ...n,
      children: [c && s === !0 && Jk(yp, {
        ref: i.context.internalBackdropRef,
        inert: wp(!m)
      }), t.children]
    })
  }) : null;
}, "DialogPortal"));
Fv(), bt(), H_(), zo(), xn(), oi();
function BL({
  store: e,
  parentContext: t,
  isDrawer: r
}) {
  const o = e.useState("open"),
    n = e.useState("disablePointerDismissal"),
    i = e.useState("modal"),
    c = e.useState("popupElement"),
    s = e.useState("floatingRootContext"),
    [m, l] = eI.useState(0),
    [u, d] = eI.useState(0),
    p = m === 0,
    h = mp(s, {
      outsidePressEvent() {
        return e.context.internalBackdropRef.current || e.context.backdropRef.current ? "intentional" : {
          mouse: i === "trap-focus" ? "sloppy" : "intentional",
          touch: "sloppy"
        };
      },
      outsidePress(f) {
        if (!e.context.outsidePressEnabledRef.current || "button" in f && f.button !== 0) return !1;
        if ("touches" in f) {
          if (f.type === "touchend") {
            if (f.changedTouches.length !== 1 || f.touches.length !== 0) return !1;
          } else if (f.touches.length !== 1) return !1;
        }
        const g = Fr(f);
        if (p && !n) {
          if (i) {
            const x = e.context.internalBackdropRef.current,
              v = e.context.backdropRef.current;
            return x || v ? x === g || v === g || tt(g, c) && !g?.hasAttribute("data-base-ui-portal") : !0;
          }
          return !0;
        }
        return !1;
      },
      escapeKey: p
    });
  return Zv(o && i === !0, c), e.useContextCallback("onNestedDialogOpen", (f, g) => {
    l(f), d(g);
  }), Oe(() => (t?.onNestedDialogOpen && (o ? t.onNestedDialogOpen(m + 1, u + (r ? 1 : 0)) : t.onNestedDialogOpen(0, 0)), () => {
    t?.onNestedDialogOpen && o && t.onNestedDialogOpen(0, 0);
  }), [r, o, m, u, t]), k_(e, {
    activeTriggerProps: h.reference,
    inactiveTriggerProps: h.trigger,
    popupProps: h.floating,
    nestedOpenDialogCount: m,
    nestedOpenDrawerCount: u
  }), null;
}
a(BL, "DialogInteractions"), pl(), pl();
var oJ = class extends as {
  static {
    a(this, "NullStore");
  }
  setState(e) {}
  update(e) {}
  set(e, t) {}
  notifyAll() {}
};
oi();
var UL = {
    ...A_,
    modal: a(e => e.modal, "modal"),
    nested: a(e => e.nested, "nested"),
    nestedOpenDialogCount: a(e => e.nestedOpenDialogCount, "nestedOpenDialogCount"),
    nestedOpenDrawerCount: a(e => e.nestedOpenDrawerCount, "nestedOpenDrawerCount"),
    disablePointerDismissal: a(e => e.disablePointerDismissal, "disablePointerDismissal"),
    openMethod: a(e => e.openMethod, "openMethod"),
    descriptionElementId: a(e => e.descriptionElementId, "descriptionElementId"),
    titleElementId: a(e => e.titleElementId, "titleElementId"),
    viewportElement: a(e => e.viewportElement, "viewportElement"),
    role: a(e => e.role, "role")
  },
  nJ = class extends as {
    static {
      a(this, "DialogStore");
    }
    constructor(e, t, r) {
      const o = new gp(),
        n = my(e, o, t, r);
      super(n, ly(o), UL);
    }
    setOpen = a((e, t) => {
      t.preventUnmountOnClose = () => {
        this.set("preventUnmountingOnClose", !0);
      }, !e && t.trigger == null && this.state.activeTriggerId != null && (t.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(e, t), !t.isCanceled && (this.state.floatingRootContext.dispatchOpenChange(e, t), this.update(y_(this.state, e, t.trigger)));
    }, "setOpen");
  };
function jL() {
  const e = new gp();
  return new oJ(Object.freeze(my(void 0, e)), Object.freeze(ly(e)), UL);
}
a(jL, "createNullDialogStore");
function my(e, t, r, o = !1) {
  return {
    ...T_(t, r, o),
    modal: !0,
    disablePointerDismissal: !1,
    viewportElement: null,
    descriptionElementId: void 0,
    titleElementId: void 0,
    openMethod: null,
    nested: !1,
    nestedOpenDialogCount: 0,
    nestedOpenDrawerCount: 0,
    role: "dialog",
    ...e
  };
}
a(my, "createInitialState");
function ly(e) {
  return {
    popupRef: yx.createRef(),
    backdropRef: yx.createRef(),
    internalBackdropRef: yx.createRef(),
    outsidePressEnabledRef: {
      current: !0
    },
    triggerElements: e,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0
  };
}
a(ly, "createInitialContext"), Xt(), Yt(), oi();
function HL(e, t) {
  const {
      children: r,
      open: o,
      defaultOpen: n = !1,
      onOpenChange: i,
      onOpenChangeComplete: c,
      disablePointerDismissal: s = !1,
      modal: m = !0,
      actionsRef: l,
      handle: u,
      triggerId: d,
      defaultTriggerId: p = null
    } = t,
    h = e === "drawer",
    f = e === "alert-dialog",
    g = f ? !0 : m,
    x = f || s,
    v = f ? "alertdialog" : "dialog",
    w = Qn(!0),
    y = w != null,
    b = {
      modal: g,
      disablePointerDismissal: x,
      nested: y,
      role: v
    },
    C = v_((A, M) => new nJ({
      open: n,
      openProp: o,
      activeTriggerId: p,
      triggerIdProp: d,
      ...b
    }, A, M), !0);
  C.useControlledProp("openProp", o), C.useControlledProp("triggerIdProp", d), C.useSyncedValues(b), C.useContextCallback("onOpenChange", i), C.useContextCallback("onOpenChangeComplete", c);
  const I = C.useState("open"),
    E = C.useState("mounted"),
    S = C.useState("payload");
  I_(C, I), C_(C);
  const {
    forceUnmount: T
  } = E_(I, C);
  oW.useImperativeHandle(l, () => ({
    unmount: T,
    close: a(() => C.setOpen(!1, We(Ee.imperativeAction)), "close")
  }), [T, C]);
  const k = I || E;
  return nW(DL.Provider, {
    value: C,
    children: [u && tI(b_, {
      handle: u,
      store: C
    }), k && tI(BL, {
      store: C,
      parentContext: w?.context,
      isDrawer: h
    }), typeof r == "function" ? r({
      payload: S
    }) : r]
  });
}
a(HL, "useRenderDialogRoot");
var aJ = Lv(a(function (t) {
  return HL("dialog", t);
}, "DialogRoot"));
ot();
var iJ = aW.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      children: c,
      ...s
    } = t,
    m = sy(),
    l = Qn(),
    u = l.useState("open"),
    d = l.useState("nested"),
    p = l.useState("transitionStatus"),
    h = l.useState("nestedOpenDialogCount"),
    f = l.useState("mounted"),
    g = l.useStateSetter("viewportElement"),
    x = h > 0;
  return et("div", t, {
    enabled: m || f,
    state: {
      open: u,
      nested: d,
      transitionStatus: p,
      nestedDialogOpen: x
    },
    ref: [r, g],
    stateAttributesMapping: VL,
    props: [{
      role: "presentation",
      hidden: !f,
      style: {
        pointerEvents: u ? void 0 : "none"
      },
      children: c
    }, s]
  });
}, "DialogViewport"));
ot(), Kn();
var cJ = iW.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      id: c,
      ...s
    } = t,
    m = Qn(),
    l = fn(c);
  return m.useSyncedValueWithCleanup("titleElementId", l), et("h2", t, {
    ref: r,
    props: [{
      id: l
    }, s]
  });
}, "DialogTitle"));
ur(), Fv(), T0(), ot(), Lr(), os(), oi(), Kn(), zo(), ob();
var sJ = n_(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      disabled: c = !1,
      nativeButton: s = !0,
      id: m,
      payload: l,
      handle: u,
      ...d
    } = t,
    p = Qn(!0),
    f = P_(u) ?? p;
  if (!f) throw new Error(zt(79));
  const g = fn(m),
    x = f.useState("floatingRootContext"),
    v = f.useState("isOpenedByTrigger", g),
    w = f.useState("triggerPopupId", g),
    y = cW.useRef(null),
    {
      registerTrigger: b,
      isMountedByThisTrigger: C
    } = S_(g, y, f, {
      payload: l
    }),
    {
      getButtonProps: I,
      buttonRef: E
    } = pn({
      disabled: c,
      native: s
    }),
    S = cl(x),
    T = tb(() => f.select("open"), M => {
      f.set("openMethod", M);
    }),
    k = {
      disabled: c,
      open: v
    },
    A = f.useState("triggerProps", C);
  return et("button", t, {
    state: k,
    ref: [E, r, b, y],
    props: [S.reference, A, T, {
      [uv]: "",
      id: g,
      "aria-haspopup": "dialog",
      "aria-expanded": v,
      "aria-controls": w
    }, d, I],
    stateAttributesMapping: Ad
  });
}, "DialogTrigger"));
Xt(), Yt(), FM();
var zL = class extends LM {
  static {
    a(this, "DialogHandle");
  }
  constructor() {
    super(jL(), "Dialog", !1);
  }
  open(e) {
    this.openByTrigger(e);
  }
  openWithPayload(e) {
    const t = this.attachedStore;
    t !== null && (t.set("payload", e), t.setOpen(!0, We(Ee.imperativeAction)));
  }
  close() {
    this.closePopup();
  }
  get isOpen() {
    return this.attachedStore?.select("open") ?? !1;
  }
};
function GL() {
  return new zL();
}
a(GL, "createDialogHandle"), Xt(), Yt(), jn();
var Qp,
  mJ = {
    lang: void 0,
    message: void 0,
    abortEarly: void 0,
    abortPipeEarly: void 0
  };
function uy(e) {
  return !e && !Qp ? mJ : {
    lang: e?.lang ?? Qp?.lang,
    message: e?.message,
    abortEarly: e?.abortEarly ?? Qp?.abortEarly,
    abortPipeEarly: e?.abortPipeEarly ?? Qp?.abortPipeEarly
  };
}
a(uy, "getGlobalConfig");
var lJ;
function KL(e) {
  return lJ?.get(e);
}
a(KL, "getGlobalMessage");
var uJ;
function WL(e) {
  return uJ?.get(e);
}
a(WL, "getSchemaMessage");
var dJ;
function $L(e, t) {
  return dJ?.get(e)?.get(t);
}
a($L, "getSpecificMessage");
function bs(e) {
  const t = typeof e;
  return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
a(bs, "_stringify");
function Ao(e, t, r, o, n) {
  const i = n && "input" in n ? n.input : r.value,
    c = n?.expected ?? e.expects ?? null,
    s = n?.received ?? bs(i),
    m = {
      kind: e.kind,
      type: e.type,
      input: i,
      expected: c,
      received: s,
      message: `Invalid ${t}: ${c ? `Expected ${c} but r` : "R"}eceived ${s}`,
      requirement: e.requirement,
      path: n?.path,
      issues: n?.issues,
      lang: o.lang,
      abortEarly: o.abortEarly,
      abortPipeEarly: o.abortPipeEarly
    },
    l = e.kind === "schema",
    u = n?.message ?? e.message ?? $L(e.reference, m.lang) ?? (l ? WL(m.lang) : null) ?? o.message ?? KL(m.lang);
  u !== void 0 && (m.message = typeof u == "function" ? u(m) : u), l && (r.typed = !1), r.issues ? r.issues.push(m) : r.issues = [m];
}
a(Ao, "_addIssue");
function YL(e, t) {
  return e === t || Number.isNaN(e) && Number.isNaN(t);
}
a(YL, "_isSameValueZero");
function XL(e, t) {
  const r = [...new Set(e)];
  return r.length > 1 ? `(${r.join(` ${t} `)})` : r[0] ?? "never";
}
a(XL, "_joinExpects");
function Jn(e) {
  return e["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: a(t => e["~run"]({
      value: t
    }, uy()), "validate")
  }, e;
}
a(Jn, "_standardSchema");
function dy(e, t) {
  return {
    kind: "validation",
    type: "check",
    reference: dy,
    async: !1,
    expects: null,
    requirement: e,
    message: t,
    "~run"(r, o) {
      return r.typed && !this.requirement(r.value) && Ao(this, "input", r, o), r;
    }
  };
}
a(dy, "check");
function qL(e, t) {
  return {
    kind: "validation",
    type: "min_value",
    reference: qL,
    async: !1,
    expects: `>=${e instanceof Date ? e.toJSON() : bs(e)}`,
    requirement: e,
    message: t,
    "~run"(r, o) {
      return r.typed && !(r.value >= this.requirement) && Ao(this, "value", r, o, {
        received: r.value instanceof Date ? r.value.toJSON() : bs(r.value)
      }), r;
    }
  };
}
a(qL, "minValue");
function ZL(e, t) {
  return {
    kind: "transformation",
    type: "parse_json",
    reference: ZL,
    config: e,
    message: t,
    async: !1,
    "~run"(r, o) {
      try {
        r.value = JSON.parse(r.value, this.config?.reviver);
      } catch (n) {
        if (n instanceof Error) Ao(this, "JSON", r, o, {
          received: `"${n.message}"`
        }), r.typed = !1;else throw n;
      }
      return r;
    }
  };
}
a(ZL, "parseJson");
function QL(e) {
  return {
    kind: "validation",
    type: "safe_integer",
    reference: QL,
    async: !1,
    expects: null,
    requirement: Number.isSafeInteger,
    message: e,
    "~run"(t, r) {
      return t.typed && !this.requirement(t.value) && Ao(this, "safe integer", t, r), t;
    }
  };
}
a(QL, "safeInteger");
var pJ = {
  abortEarly: !0
};
function JL(e, t, r) {
  return typeof e.fallback == "function" ? e.fallback(t, r) : e.fallback;
}
a(JL, "getFallback");
function py(e, t, r) {
  return typeof e.default == "function" ? e.default(t, r) : e.default;
}
a(py, "getDefault");
function ea(e, t) {
  return !e["~run"]({
    value: t
  }, pJ).issues;
}
a(ea, "is");
function e4(e, t) {
  return Jn({
    kind: "schema",
    type: "array",
    reference: e4,
    expects: "Array",
    async: !1,
    item: e,
    message: t,
    "~run"(r, o) {
      const n = r.value;
      if (Array.isArray(n)) {
        r.typed = !0, r.value = [];
        for (let i = 0; i < n.length; i++) {
          const c = n[i],
            s = this.item["~run"]({
              value: c
            }, o);
          if (s.issues) {
            const m = {
              type: "array",
              origin: "value",
              input: n,
              key: i,
              value: c
            };
            for (const l of s.issues) l.path ? l.path.unshift(m) : l.path = [m], r.issues?.push(l);
            if (r.issues || (r.issues = s.issues), o.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          s.typed || (r.typed = !1), r.value.push(s.value);
        }
      } else Ao(this, "type", r, o);
      return r;
    }
  });
}
a(e4, "array");
function qi(e) {
  return Jn({
    kind: "schema",
    type: "function",
    reference: qi,
    expects: "Function",
    async: !1,
    message: e,
    "~run"(t, r) {
      return typeof t.value == "function" ? t.typed = !0 : Ao(this, "type", t, r), t;
    }
  });
}
a(qi, "function_");
function t4(e, t) {
  return Jn({
    kind: "schema",
    type: "literal",
    reference: t4,
    expects: bs(e),
    async: !1,
    literal: e,
    message: t,
    "~run"(r, o) {
      return YL(r.value, this.literal) ? r.typed = !0 : Ao(this, "type", r, o), r;
    }
  });
}
a(t4, "literal");
function fy(e) {
  return Jn({
    kind: "schema",
    type: "number",
    reference: fy,
    expects: "number",
    async: !1,
    message: e,
    "~run"(t, r) {
      return typeof t.value == "number" && !isNaN(t.value) ? t.typed = !0 : Ao(this, "type", t, r), t;
    }
  });
}
a(fy, "number");
function r4(e, t) {
  return Jn({
    kind: "schema",
    type: "object",
    reference: r4,
    expects: "Object",
    async: !1,
    entries: e,
    message: t,
    "~run"(r, o) {
      const n = r.value;
      if (n && typeof n == "object") {
        r.typed = !0, r.value = {};
        for (const i in this.entries) {
          const c = this.entries[i];
          if (i in n || (c.type === "exact_optional" || c.type === "optional" || c.type === "nullish") && c.default !== void 0) {
            const s = i in n ? n[i] : py(c),
              m = c["~run"]({
                value: s
              }, o);
            if (m.issues) {
              const l = {
                type: "object",
                origin: "value",
                input: n,
                key: i,
                value: s
              };
              for (const u of m.issues) u.path ? u.path.unshift(l) : u.path = [l], r.issues?.push(u);
              if (r.issues || (r.issues = m.issues), o.abortEarly) {
                r.typed = !1;
                break;
              }
            }
            m.typed || (r.typed = !1), r.value[i] = m.value;
          } else if (c.fallback !== void 0) r.value[i] = JL(c);else if (c.type !== "exact_optional" && c.type !== "optional" && c.type !== "nullish" && (Ao(this, "key", r, o, {
            input: void 0,
            expected: `"${i}"`,
            path: [{
              type: "object",
              origin: "key",
              input: n,
              key: i,
              value: n[i]
            }]
          }), o.abortEarly)) break;
        }
      } else Ao(this, "type", r, o);
      return r;
    }
  });
}
a(r4, "object");
function o4(e, t) {
  return Jn({
    kind: "schema",
    type: "optional",
    reference: o4,
    expects: `(${e.expects} | undefined)`,
    async: !1,
    wrapped: e,
    default: t,
    "~run"(r, o) {
      return r.value === void 0 && (this.default !== void 0 && (r.value = py(this, r, o)), r.value === void 0) ? (r.typed = !0, r) : this.wrapped["~run"](r, o);
    }
  });
}
a(o4, "optional");
function n4(e, t) {
  return Jn({
    kind: "schema",
    type: "picklist",
    reference: n4,
    expects: XL(e.map(bs), "|"),
    async: !1,
    options: e,
    message: t,
    "~run"(r, o) {
      return this.options.includes(r.value) ? r.typed = !0 : Ao(this, "type", r, o), r;
    }
  });
}
a(n4, "picklist");
function ws(e) {
  return Jn({
    kind: "schema",
    type: "string",
    reference: ws,
    expects: "string",
    async: !1,
    message: e,
    "~run"(t, r) {
      return typeof t.value == "string" ? t.typed = !0 : Ao(this, "type", t, r), t;
    }
  });
}
a(ws, "string");
function a4(...e) {
  return Jn({
    ...e[0],
    pipe: e,
    "~run"(t, r) {
      for (const o of e) if (o.kind !== "metadata") {
        if (t.issues && (o.kind === "schema" || o.kind === "transformation")) {
          t.typed = !1;
          break;
        }
        (!t.issues || !r.abortEarly && !r.abortPipeEarly) && (t = o["~run"](t, r));
      }
      return t;
    }
  });
}
a(a4, "pipe");
function i4(e, t, r) {
  const o = e["~run"]({
    value: t
  }, uy(r));
  return {
    typed: o.typed,
    success: !o.issues,
    output: o.value,
    issues: o.issues
  };
}
a(i4, "safeParse"), nb(), fo();
var fJ = {
  atLeast: "(width >= 512px)",
  below: "(width < 512px)"
};
Tr();
var Jp = 0,
  c4 = "",
  s4 = "",
  m4 = "";
function l4(e = !0) {
  lW(() => {
    if (!e || globalThis.document === void 0) return;
    const t = document.documentElement;
    if (Jp === 0) {
      c4 = t.style.overflowX, s4 = t.style.overflowY, m4 = document.body.style.paddingRight;
      const r = window.innerWidth - t.clientWidth;
      if (r > 0) {
        const o = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;
        document.body.style.paddingRight = `${o + r}px`;
      }
      t.style.overflowX = "hidden", t.style.overflowY = "hidden";
    }
    return Jp += 1, () => {
      Jp -= 1, Jp === 0 && (t.style.overflowX = c4, t.style.overflowY = s4, document.body.style.paddingRight = m4);
    };
  }, [e]);
}
a(l4, "useBodyScrollLock"), mb();
function hy(e) {
  const t = nI(0),
    r = nI(null);
  return uW(o => {
    if (r.current?.(), r.current = null, !o) return;
    const n = o;
    function i() {
      const m = e === "x" ? n.scrollLeft : n.scrollTop,
        l = e === "x" ? n.clientWidth : n.clientHeight,
        u = e === "x" ? n.scrollWidth : n.scrollHeight,
        d = m > 0,
        p = m + l < u - 1,
        h = d && p ? "both" : d ? "start" : p ? "end" : null;
      h == null ? n.removeAttribute("data-scroll-fade") : n.getAttribute("data-scroll-fade") !== h && n.setAttribute("data-scroll-fade", h);
    }
    a(i, "measure");
    function c() {
      cancelAnimationFrame(t.current), t.current = requestAnimationFrame(i);
    }
    a(c, "schedule"), i(), n.addEventListener("scroll", c, {
      passive: !0
    });
    const s = Cp(n, {
      onResize: c,
      onMutate: c
    });
    r.current = () => {
      cancelAnimationFrame(t.current), n.removeEventListener("scroll", c), s();
    };
  }, [e]);
}
a(hy, "useScrollFade");
function xy(e) {
  return aI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-chevron-left-md",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: aI("path", {
      d: "m14.91 6-6 6 6 6-1.41 1.41L6.09 12l7.41-7.41z"
    })
  });
}
a(xy, "IconChevronLeftMd");
function gy(e) {
  return iI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-close-md",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: iI("path", {
      d: "M18.7 6.7 13.42 12l5.3 5.3-1.42 1.4-5.3-5.29-5.28 5.3-1.42-1.42L10.6 12 5.3 6.7l1.42-1.4L12 10.58l5.3-5.3z"
    })
  });
}
a(gy, "IconCloseMd");
var hJ = dW(!1);
function u4() {
  return pW(hJ);
}
a(u4, "useSuppressPortaledContent"), nb(), Tr(), mb();
function d4({
  className: e,
  ref: t,
  ...r
}) {
  const o = cs(t, ab());
  return fW("div", {
    ref: o,
    className: _e("scrollbar-hide relative min-h-0 overflow-y-auto", e),
    ...r
  });
}
a(d4, "ScrollArea");
var Zi = rI({
    descriptionId: "",
    descriptionMounted: !1,
    dismissOnBackdropPress: !0,
    mobileSize: "md",
    open: void 0,
    portal: !0,
    requestClose: a(() => {}, "requestClose"),
    setDescriptionMounted: a(() => {}, "setDescriptionMounted"),
    setTitleMounted: a(() => {}, "setTitleMounted"),
    size: "md",
    titleId: "",
    titleMounted: !1
  }),
  xJ = {
    ...We(Ee.none),
    preventUnmountOnClose() {}
  };
function p4(e) {
  const t = e.event.target;
  return e.reason === Ee.escapeKey && t instanceof Element && t.closest('[role="menu"], [role="listbox"]')?.closest("[data-ending-style]") != null;
}
a(p4, "isEscapeFromClosingPopup");
function dt(e) {
  const {
      open: t,
      defaultOpen: r,
      onOpenChange: o,
      size: n = "md",
      mobileSize: i,
      portal: c = !0,
      container: s,
      modal: m,
      disablePointerDismissal: l,
      children: u,
      ...d
    } = e,
    p = u4(),
    h = !c,
    [f, g] = Vu(r ?? !1),
    x = t ?? (h ? f : void 0),
    [v, w] = Vu(!1);
  x && p && !v ? w(!0) : !x && v && w(!1);
  const b = x === void 0 ? void 0 : x && !(p || v),
    C = i === "fullscreen" ? "lg" : i ?? (n === "custom" ? "lg" : n),
    I = oI(),
    E = oI(),
    [S, T] = Vu(!1),
    [k, A] = Vu(!1),
    M = h ? !1 : m,
    R = h || !!l,
    _ = da(o);
  Pc(() => {
    _.current = o;
  }), Pc(() => {
    p && x && _.current?.(!1, xJ);
  }, [p, x]);
  const B = mW(() => ({
    container: s,
    descriptionId: E,
    descriptionMounted: k,
    dismissOnBackdropPress: !l,
    mobileSize: C,
    open: b,
    portal: c,
    requestClose(G) {
      g(!1), _.current?.(!1, G);
    },
    setDescriptionMounted: A,
    setTitleMounted: T,
    size: n,
    titleId: I,
    titleMounted: S
  }), [n, C, b, c, s, l, I, E, S, k]);
  return Ct(Zi.Provider, {
    value: B,
    children: Ct(Wo.Root, {
      ...d,
      modal: M,
      disablePointerDismissal: R,
      open: b,
      defaultOpen: b === void 0 ? r : void 0,
      onOpenChange: a((G, j) => {
        h && !G && p4(j) || (h && (g(G), t === void 0 && G && w(!1)), o?.(G, j));
      }, "onOpenChange"),
      children: u
    })
  });
}
a(dt, "Modal");
function f4(e) {
  return Ct(Wo.Trigger, {
    ...e
  });
}
a(f4, "ModalTrigger");
var h4 = rI({});
function x4(e) {
  const {
      backdropBlur: t,
      backdrop: r = !0,
      backdropClassName: o,
      padding: n,
      anchor: i,
      className: c,
      children: s,
      render: m,
      initialFocus: l,
      finalFocus: u,
      ref: d,
      ...p
    } = e,
    {
      size: h,
      mobileSize: f,
      open: g,
      portal: x,
      container: v
    } = ki(Zi),
    w = da(null),
    y = f === "md" && x,
    {
      popupRef: b,
      closeRef: C,
      dragHandleProps: I
    } = M4({
      enabled: y
    }),
    E = _e(vJ({
      size: h,
      mobileSize: f,
      portal: x,
      padding: n,
      anchor: i
    }), c),
    S = cs(cs(b, d), hy("y"));
  return x ? Fu(Wo.Portal, {
    ...(v ? {
      container: v
    } : {}),
    children: [r ? Ct(Wo.Backdrop, {
      forceRender: !0,
      className: _e("bg-overlay-normal pointer-events-auto fixed inset-0 z-50 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0", t && "backdrop-blur-xs", o)
    }) : null, Fu(Wo.Popup, {
      "data-slot": "xds-modal-surface",
      ...p,
      render: m,
      initialFocus: l ?? b,
      finalFocus: u,
      ref: S,
      className: _e("pointer-events-auto", E),
      children: [Ct(h4.Provider, {
        value: I,
        children: s
      }), Ct(Wo.Close, {
        ref: C,
        className: "hidden",
        tabIndex: -1
      })]
    })]
  }) : g === !1 ? null : Fu(X7, {
    children: [r ? Ct(I4, {
      backdropRef: w,
      backdropBlur: t,
      className: o
    }) : null, Ct(R4, {
      className: E,
      popupProps: p,
      setPopupRef: S,
      backdropRef: w,
      children: s
    })]
  });
}
a(x4, "ModalContent");
function vy(e) {
  const t = da(null);
  return sW(r => {
    if (t.current?.(), t.current = null, !r) return;
    const o = r.closest('[data-slot="xds-modal-surface"]');
    if (!o) return;
    const n = new ResizeObserver(([i]) => {
      const c = i?.borderBoxSize[0]?.blockSize;
      c !== void 0 && o.style.setProperty(e, `${c}px`);
    });
    n.observe(r), t.current = () => {
      n.disconnect(), o.style.removeProperty(e);
    };
  }, [e]);
}
a(vy, "useSurfaceScrollPadding");
var ef = "text-primary hover:bg-btn-ghost-hover active:bg-btn-ghost-pressed flex size-9 shrink-0 items-center justify-center rounded-full transition-colors [&_svg]:size-[18px]";
function g4({
  titleAlign: e = "start",
  closePlacement: t,
  hideClose: r,
  onBack: o,
  className: n,
  children: i,
  ...c
}) {
  const s = ki(h4),
    {
      t: m
    } = mt(),
    l = vy("--x-modal-header-h");
  return Fu("div", {
    ...s,
    ...c,
    ref: l,
    className: _e("flex items-center justify-between", s.onTouchStart != null && "max-sm:touch-none", "isolate sticky top-0 z-10", "before:pointer-events-none before:absolute before:-inset-x-(--x-modal-pad) before:-top-(--x-modal-pad) before:-bottom-12 before:-z-10 before:bg-(--x-modal-bg) before:mask-[linear-gradient(to_bottom,black_15%,rgb(0_0_0/0.85)_35%,rgb(0_0_0/0.5)_60%,rgb(0_0_0/0.15)_85%,transparent)]", "before:opacity-0 before:transition-opacity before:duration-150 before:ease-out group-data-[scroll-fade=start]/xds-modal:before:opacity-100 group-data-[scroll-fade=both]/xds-modal:before:opacity-100", n),
    children: [o ? Ct("button", {
      "aria-label": m("Back"),
      className: _e(ef, "-my-2 -ms-[9px] self-start"),
      onClick: o,
      type: "button",
      children: Ct(xy, {})
    }) : null, e === "center" && !o && !r ? Ct("span", {
      "aria-hidden": !0,
      className: "-ms-[9px] w-9 shrink-0"
    }) : null, Ct("div", {
      className: "@container flex-1",
      children: Ct("div", {
        className: _e("w-fit transition-transform duration-200", o || e === "center" ? "translate-x-[calc(50cqw-50%)] rtl:-translate-x-[calc(50cqw-50%)]" : e === "end" ? "translate-x-[calc(100cqw-100%)] rtl:-translate-x-[calc(100cqw-100%)]" : "translate-x-0"),
        children: i
      })
    }), r ? null : Ct(Wo.Close, {
      "aria-label": m("Close"),
      className: _e(ef, "-my-2 -me-[9px] self-start"),
      children: Ct(gy, {})
    })]
  });
}
a(g4, "ModalHeader");
var gJ = "z-20 [--x-modal-corner-pad:max(var(--x-modal-pad,--spacing(6)),--spacing(4))]",
  v4 = "absolute -top-2";
function by({
  children: e
}) {
  const {
    size: t
  } = ki(Zi);
  return Ct("div", {
    className: _e(gJ, t === "custom" ? "absolute inset-x-(--x-modal-corner-pad) top-(--x-modal-corner-pad)" : "sticky top-[calc(var(--x-modal-corner-pad)-var(--x-modal-pad))] -mb-4 h-0 mx-[calc(var(--x-modal-corner-pad)-var(--x-modal-pad))]"),
    children: e
  });
}
a(by, "ModalCornerAnchor");
function b4({
  className: e,
  ...t
}) {
  const {
    t: r
  } = mt();
  return Ct(by, {
    children: Ct("button", {
      "aria-label": r("Back"),
      type: "button",
      ...t,
      className: _e(ef, v4, "-start-[9px]", e),
      children: Ct(xy, {})
    })
  });
}
a(b4, "ModalBackButton");
function w4({
  className: e,
  ...t
}) {
  const {
    t: r
  } = mt();
  return Ct(by, {
    children: Ct(Wo.Close, {
      "aria-label": r("Close"),
      ...t,
      className: _e(ef, v4, "-end-[9px]", e),
      children: Ct(gy, {})
    })
  });
}
a(w4, "ModalCloseButton");