function ERr(r) {
  return {
    name: "inline",
    async fn(e) {
      const a = e.elements.reference;
      if (typeof a?.getClientRects != "function") return {};
      const s = CRr(a),
        l = r.current,
        u = l?.element === a || l?.element === s ? l : void 0,
        p = xRr(a, e.placement, u);
      if (!p || typeof e.platform.getElementRects != "function") return {};
      const m = await e.platform.getElementRects({
        reference: {
          contextElement: s,
          getBoundingClientRect() {
            return p;
          }
        },
        floating: e.elements.floating,
        strategy: e.strategy
      });
      return e.rects.reference.x === m.reference.x && e.rects.reference.y === m.reference.y && e.rects.reference.width === m.reference.width && e.rects.reference.height === m.reference.height ? {} : {
        reset: {
          rects: m
        }
      };
    }
  };
}
i(ERr, "createInlineMiddleware"), Hc(), tc();
var ARr = class {
  constructor(e, a, s = !0) {
    Ye(this, "attachedStores", []), Ye(this, "attachedStoreValue", null), Ye(this, "storeListeners", new Set()), this.fallbackStore = e, this.componentName = a, this.throwOnMissingTrigger = s;
  }
  get attachedStore() {
    return this.attachedStoreValue;
  }
  get store() {
    return this.attachedStoreValue ?? this.fallbackStore;
  }
  get serverStore() {
    return this.fallbackStore;
  }
  subscribeStore(e) {
    return this.storeListeners.add(e), () => {
      this.storeListeners.delete(e);
    };
  }
  attachStore(e) {
    if (this.attachedStores.push(e), this.setActiveStore(e), this.attachedStores.length > 1) {
      const a = this;
      (a.overlapWarningFrame ?? (a.overlapWarningFrame = I$.create())).request(() => {
        this.attachedStores.length > 1 && console.warn("Base UI: A handle is attached to more than one mounted root at the same time. The most recently mounted root takes over and the previous one stops being controlled by the handle. A handle should be used by a single root that stays mounted for the lifetime of the handle.");
      });
    }
    return () => {
      const a = this.attachedStores.lastIndexOf(e);
      a !== -1 && this.attachedStores.splice(a, 1), this.setActiveStore(this.attachedStores[this.attachedStores.length - 1] ?? null);
    };
  }
  setActiveStore(e) {
    this.attachedStoreValue !== e && (this.attachedStoreValue = e, this.storeListeners.forEach(a => {
      a();
    }));
  }
  openByTrigger(e) {
    const a = this.attachedStore;
    if (a === null) {
      console.warn(`Base UI: ${this.componentName}Handle.open() was called while no root using this handle is mounted. The call was ignored; mount a root with this handle before opening it imperatively.`);
      return;
    }
    let s;
    if (e) {
      for (let l = this.attachedStores.length - 1; l >= 0 && !s; l -= 1) s = this.attachedStores[l].context.triggerElements.getById(e);
      s ?? (s = this.fallbackStore.context.triggerElements.getById(e));
    }
    if (e && !s) {
      if (this.throwOnMissingTrigger) throw new Error(`Base UI: ${this.componentName}Handle.open() was called with the trigger id "${e}", but no matching trigger is registered with this handle. An anchored popup cannot open without a trigger to anchor to. Pass the id of a mounted ${this.componentName}.Trigger that has this handle set on its "handle" prop.`);
      console.warn(`Base UI: ${this.componentName}Handle.open: No trigger found with id "${e}". The popup will open, but the trigger will not be associated with it.`);
    }
    a.setOpen(!0, Yi(fr.imperativeAction, void 0, s));
  }
  closePopup() {
    const e = this.attachedStore;
    if (e === null) {
      console.warn(`Base UI: ${this.componentName}Handle.close() was called while no root using this handle is mounted. The call was ignored.`);
      return;
    }
    e.setOpen(!1, Yi(fr.imperativeAction));
  }
};
i(ARr, "BasePopupHandle");
var _Ht = ARr;
Ol(), qY(), yc(), Co(), b1(), Co(), ou();
function TRr(r, e) {
  return r === e && (r !== 0 || 1 / r === 1 / e) || r !== r && e !== e;
}
i(TRr, "is");
var E8i = typeof Object.is == "function" ? Object.is : TRr;
function $Rr(r, e, a, s, l) {
  const u = Ahi(null);
  let p;
  u.current === null ? (p = {
    hasValue: !1,
    value: null
  }, u.current = p) : p = u.current;
  const m = $hi(() => {
      let g = !1,
        _,
        k;
      const x = i(A => {
        if (!g) {
          g = !0, _ = A;
          const M = s(A);
          if (l !== void 0 && p.hasValue) {
            const P = p.value;
            if (l(P, M)) return k = P, P;
          }
          return k = M, M;
        }
        const $ = _,
          I = k;
        if (E8i($, A)) return I;
        const R = s(A);
        return l !== void 0 && l(I, R) ? I : (_ = A, k = R, R);
      }, "memoizedSelector");
      return [i(() => x(e()), "getSnapshotWithSelector"), a === void 0 ? void 0 : () => x(a())];
    }, [e, a, s, l]),
    b = Ehi(r, m[0], m[1]);
  return Thi(() => {
    p.hasValue = !0, p.value = b;
  }, [b]), b;
}
i($Rr, "useSyncExternalStoreWithSelector"), r$t();
var A8i = CIe(19),
  T8i = A8i ? NRr : RRr;
function vHt(r, e, a, s, l) {
  return T8i(r, e, a, s, l);
}
i(vHt, "useStore");
function IRr(r, e, a, s, l) {
  const u = Shi.useCallback(() => e(r.getSnapshot(), a, s, l), [r, e, a, s, l]);
  return CTe(r.subscribe, u, u);
}
i(IRr, "useStoreR19"), vNr({
  before(r) {
    r.syncIndex = 0, r.didInitialize || (r.syncTick = 1, r.syncHooks = [], r.didChangeStore = !0, r.getSnapshot = () => {
      let e = !1;
      for (let a = 0; a < r.syncHooks.length; a += 1) {
        const s = r.syncHooks[a],
          l = s.selector(s.store.state, s.a1, s.a2, s.a3);
        Object.is(s.value, l) || (e = !0, s.value = l);
      }
      return e && (r.syncTick += 1), r.syncTick;
    });
  },
  after(r) {
    r.syncHooks.length > 0 && (r.didChangeStore && (r.didChangeStore = !1, r.subscribe = e => {
      const a = new Set();
      for (const l of r.syncHooks) a.add(l.store);
      const s = [];
      for (const l of a) s.push(l.subscribe(e));
      return () => {
        for (const l of s) l();
      };
    }), CTe(r.subscribe, r.getSnapshot, r.getSnapshot));
  }
});
function NRr(r, e, a, s, l) {
  const u = _Nr();
  if (!u) return IRr(r, e, a, s, l);
  const p = u.syncIndex;
  u.syncIndex += 1;
  let m;
  return u.didInitialize ? (m = u.syncHooks[p], (m.store !== r || m.selector !== e || !Object.is(m.a1, a) || !Object.is(m.a2, s) || !Object.is(m.a3, l)) && (m.store !== r && (u.didChangeStore = !0), m.store = r, m.selector = e, m.a1 = a, m.a2 = s, m.a3 = l, m.value = e(r.getSnapshot(), a, s, l))) : (m = {
    store: r,
    selector: e,
    a1: a,
    a2: s,
    a3: l,
    value: e(r.getSnapshot(), a, s, l)
  }, u.syncHooks.push(m)), m.value;
}
i(NRr, "useStoreFast");
function RRr(r, e, a, s, l) {
  return $Rr(r.subscribe, r.getSnapshot, r.getSnapshot, u => e(u, a, s, l));
}
i(RRr, "useStoreLegacy");
var MRr = class {
  constructor(e) {
    Ye(this, "subscribe", i(a => (this.listeners.add(a), () => {
      this.listeners.delete(a);
    }), "subscribe")), Ye(this, "getSnapshot", i(() => this.state, "getSnapshot")), this.state = e, this.listeners = new Set(), this.updateTick = 0;
  }
  static create(e) {
    return new this(e);
  }
  setState(e) {
    if (this.state === e) return;
    this.state = e, this.updateTick += 1;
    const a = this.updateTick;
    for (const s of this.listeners) {
      if (a !== this.updateTick) return;
      s(e);
    }
  }
  update(e) {
    for (const a in e) if (!Object.is(this.state[a], e[a])) {
      this.setState({
        ...this.state,
        ...e
      });
      return;
    }
  }
  set(e, a) {
    Object.is(this.state[e], a) || this.setState({
      ...this.state,
      [e]: a
    });
  }
  notifyAll() {
    const e = {
      ...this.state
    };
    this.setState(e);
  }
  use(e, a, s, l) {
    return vHt(this, e, a, s, l);
  }
};
i(MRr, "Store");
var $8i = MRr;
yc(), Co(), Ol();
var PRr = class extends $8i {
  constructor(e, a = {}, s) {
    super(e), this.context = a, this.selectors = s;
  }
  useSyncedValue(e, a) {
    Lz.useDebugValue(e);
    const s = this;
    Lr(() => {
      s.state[e] !== a && s.set(e, a);
    }, [s, e, a]);
  }
  useSyncedValueWithCleanup(e, a) {
    const s = this;
    Lr(() => (s.state[e] !== a && s.set(e, a), () => {
      s.set(e, void 0);
    }), [s, e, a]);
  }
  useSyncedValues(e) {
    const a = this;
    {
      Lz.useDebugValue(e, p => Object.keys(p));
      const l = Lz.useRef(Object.keys(e)).current,
        u = Object.keys(e);
      (l.length !== u.length || l.some((p, m) => p !== u[m])) && console.error("ReactStore.useSyncedValues expects the same prop keys on every render. Keys should be stable.");
    }
    const s = Object.values(e);
    Lr(() => {
      a.update(e);
    }, [a, ...s]);
  }
  useControlledProp(e, a) {
    Lz.useDebugValue(e);
    const s = this,
      l = a !== void 0;
    Lr(() => {
      l && !Object.is(s.state[e], a) && s.setState({
        ...s.state,
        [e]: a
      });
    }, [s, e, a, l]);
    {
      const u = this.controlledValues ?? (this.controlledValues = new Map());
      u.has(e) || u.set(e, l);
      const p = u.get(e);
      p !== void 0 && p !== l && console.error(`A component is changing the ${l ? "" : "un"}controlled state of ${e.toString()} to be ${l ? "un" : ""}controlled. Elements should not switch from uncontrolled to controlled (or vice versa).`);
    }
  }
  select(e, a, s, l) {
    const u = this.selectors[e];
    return u(this.state, a, s, l);
  }
  useState(e, a, s, l) {
    return Lz.useDebugValue(e), vHt(this, this.selectors[e], a, s, l);
  }
  useContextCallback(e, a) {
    Lz.useDebugValue(e);
    const s = Hr(a ?? ec);
    this.context[e] = s;
  }
  useStateSetter(e) {
    const a = Lz.useRef(void 0);
    return a.current === void 0 && (a.current = s => {
      this.set(e, s);
    }), a.current;
  }
  observe(e, a) {
    let s;
    typeof e == "function" ? s = e : s = this.selectors[e];
    let l = s(this.state);
    return a(l, l, this), this.subscribe(u => {
      const p = s(u);
      if (!Object.is(l, p)) {
        const m = l;
        l = p, a(p, m, this);
      }
    });
  }
};
i(PRr, "ReactStore");
var Eq = PRr;
function jRr() {
  const [, r] = GVn.useState({});
  return GVn.useCallback(() => {
    r({});
  }, []);
}
i(jRr, "useForcedRerendering");
var I8i = {
    open: i(r => r.open, "open"),
    transitionStatus: i(r => r.transitionStatus, "transitionStatus"),
    domReferenceElement: i(r => r.domReferenceElement, "domReferenceElement"),
    referenceElement: i(r => r.positionReference ?? r.referenceElement, "referenceElement"),
    floatingElement: i(r => r.floatingElement, "floatingElement"),
    floatingId: i(r => r.floatingId, "floatingId")
  },
  LRr = class extends Eq {
    constructor(e) {
      const {
        syncOnly: a,
        nested: s,
        onOpenChange: l,
        triggerElements: u,
        ...p
      } = e;
      super({
        ...p,
        positionReference: p.referenceElement,
        domReferenceElement: p.referenceElement
      }, {
        onOpenChange: l,
        dataRef: {
          current: {}
        },
        events: oHt(),
        nested: s,
        triggerElements: u
      }, I8i), Ye(this, "syncOpenEvent", i((m, b) => {
        (!m || !this.state.open || b != null && jNr(b)) && (this.context.dataRef.current.openEvent = m ? b : void 0);
      }, "syncOpenEvent")), Ye(this, "dispatchOpenChange", i((m, b) => {
        this.syncOpenEvent(m, b.event);
        const g = {
          open: m,
          reason: b.reason,
          nativeEvent: b.event,
          nested: this.context.nested,
          triggerElement: b.trigger
        };
        this.context.events.emit("openchange", g);
      }, "dispatchOpenChange")), Ye(this, "setOpen", i((m, b) => {
        if (this.syncOnly) {
          this.context.onOpenChange?.(m, b);
          return;
        }
        this.dispatchOpenChange(m, b), this.context.onOpenChange?.(m, b);
      }, "setOpen")), this.syncOnly = a;
    }
  };
i(LRr, "FloatingRootStore");
var kHt = LRr;
function xHt(r) {
  const {
      popupStore: e,
      treatPopupAsFloatingElement: a = !1,
      floatingRootContext: s,
      floatingId: l,
      nested: u,
      onOpenChange: p
    } = r,
    m = e.useState("open"),
    b = e.useState("activeTriggerElement"),
    g = e.useState(a ? "popupElement" : "positionerElement"),
    _ = e.context.triggerElements,
    k = p,
    x = Chi.useRef(null);
  s === void 0 && x.current === null && (x.current = new kHt({
    open: m,
    transitionStatus: void 0,
    referenceElement: b,
    floatingElement: g,
    triggerElements: _,
    onOpenChange: k,
    floatingId: l,
    syncOnly: !0,
    nested: u
  }));
  const C = s ?? x.current;
  return e.useSyncedValue("floatingId", l), Lr(() => {
    const E = {
      open: m,
      floatingId: l,
      referenceElement: b,
      floatingElement: g
    };
    Bo(b) && (E.domReferenceElement = b), C.state.positionReference === C.state.referenceElement && (E.positionReference = b), C.update(E);
  }, [m, l, b, g, C]), C.context.onOpenChange = k, C.context.nested = u, C;
}
i(xHt, "useSyncedFloatingRootContext"), Co();
function xw(r, e = !1, a = !1, s = !1) {
  const [l, u] = WVn.useState(r && e ? "idle" : void 0),
    [p, m] = WVn.useState(r && !s);
  return r && !p && (m(!0), u("starting")), !r && p && l !== "ending" && !a && u("ending"), !r && !p && l === "ending" && u(void 0), Lr(() => {
    if (!r && p && l !== "ending" && a) {
      const b = I$.request(() => {
        u("ending");
      });
      return () => {
        I$.cancel(b);
      };
    }
  }, [r, p, l, a]), Lr(() => {
    if (!r || e) return;
    const b = I$.request(() => {
      u(void 0);
    });
    return () => {
      I$.cancel(b);
    };
  }, [e, r]), Lr(() => {
    if (!r || !e) return;
    r && p && l !== "idle" && u("starting");
    const b = I$.request(() => {
      u("idle");
    });
    return () => {
      I$.cancel(b);
    };
  }, [e, r, p, l]), {
    mounted: p,
    setMounted: m,
    transitionStatus: l
  };
}
i(xw, "useTransitionStatus"), yc(), yc();
var XLe = null;
function DRr(r) {
  if (!XLe) {
    const e = [];
    XLe = e, queueMicrotask(() => {
      XLe = null, HVn.flushSync(() => {
        for (const a of e) a();
      });
    });
  }
  XLe.push(r);
}
i(DRr, "flushBeforePaint");
function zQ(r, e = !1, a = !1) {
  const s = N$();
  return Hr((l, u = null) => {
    s.cancel();
    const p = m8(r);
    if (p == null) return;
    const m = p,
      b = i(() => {
        if (!a) {
          HVn.flushSync(l);
          return;
        }
        DRr(() => {
          u?.aborted || l();
        });
      }, "done");
    if (typeof m.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      l();
      return;
    }
    function g() {
      Promise.all(m.getAnimations().map(_ => _.finished)).then(() => {
        u?.aborted || b();
      }, () => {
        if (u?.aborted) return;
        if (m.getAnimations().some(k => k.pending || k.playState !== "finished")) {
          g();
          return;
        }
        b();
      });
    }
    if (i(g, "exec"), e) {
      const _ = RWt;
      if (!m.hasAttribute(_)) {
        s.request(g);
        return;
      }
      const k = new MutationObserver(() => {
        m.hasAttribute(_) || (k.disconnect(), g());
      });
      k.observe(m, {
        attributes: !0,
        attributeFilter: [_]
      }), u?.addEventListener("abort", () => k.disconnect(), {
        once: !0
      });
      return;
    }
    s.request(g);
  });
}
i(zQ, "useAnimationsFinished");
function jb(r) {
  const {
      enabled: e = !0,
      open: a,
      ref: s,
      batch: l = !1,
      onComplete: u
    } = r,
    p = Hr(u),
    m = zQ(s, a, l);
  Ihi.useEffect(() => {
    if (!e) return;
    const b = new AbortController();
    return m(p, b.signal), () => {
      b.abort();
    };
  }, [e, a, p, m]);
}
i(jb, "useOpenChangeComplete"), Hc(), tc();
var Sbe = {
  tabIndex: -1,
  [$Wt]: ""
};
function CHt(r, e = !1) {
  const a = aP(),
    s = HP() != null,
    l = Km(() => r(a, s)).current;
  return xHt({
    popupStore: l,
    treatPopupAsFloatingElement: e,
    floatingRootContext: l.state.floatingRootContext,
    floatingId: a,
    nested: s,
    onOpenChange: l.setOpen
  }), l;
}
i(CHt, "usePopupRootStore");
function YLe({
  handle: r,
  store: e
}) {
  return Lr(() => r.attachStore(e), [r, e]), null;
}
i(YLe, "PopupHandleAttachment");
function SHt(r) {
  const e = r.context.triggerElements.size;
  r.select("open") && r.state.triggerCount !== e && r.set("triggerCount", e);
}
i(SHt, "syncTriggerCount");
function EHt(r, e) {
  const a = UVn.useRef(null);
  return Hr(s => {
    const l = a.current;
    if (l !== null) {
      if (l.element === s && l.store === e && l.id === r) return;
      a.current = null;
      const u = l.store;
      u.context.triggerElements.getById(l.id) === l.element && (u.context.triggerElements.delete(l.id), SHt(u));
    }
    s !== null && r !== void 0 && (a.current = {
      store: e,
      id: r,
      element: s
    }, e.context.triggerElements.add(r, s), SHt(e));
  });
}
i(EHt, "useTriggerRegistration");
function AHt(r, e, a, s = !1) {
  let l = r.preventUnmountingOnClose;
  e ? l = !1 : s && (l = !0);
  const u = a?.id ?? null;
  let p = r.activeTriggerId,
    m = r.activeTriggerElement;
  return (u || e) && (p = u, m = a ?? null), {
    open: e,
    preventUnmountingOnClose: l,
    activeTriggerId: p,
    activeTriggerElement: m
  };
}
i(AHt, "createPopupOpenState");
function THt(r) {
  let e = !1;
  return r.preventUnmountOnClose = () => {
    e = !0;
  }, () => e;
}
i(THt, "attachPreventUnmountOnClose");
function $Ht(r, e, a, s = {}) {
  const l = a.reason,
    u = l === fr.triggerHover,
    p = e && l === fr.triggerFocus,
    m = !e && (l === fr.triggerPress || l === fr.escapeKey),
    b = THt(a);
  if (r.context.onOpenChange?.(e, a), a.isCanceled) return;
  s.onBeforeDispatch?.(), r.state.floatingRootContext.dispatchOpenChange(e, a);
  const g = i(() => {
    const _ = AHt(r.state, e, a.trigger, b()),
      k = {
        ...s.extraState,
        ..._
      };
    p ? k.instantType = "focus" : m ? k.instantType = "dismiss" : u && (k.instantType = void 0), r.update(k);
  }, "changeState");
  u ? xhi.flushSync(g) : g();
}
i($Ht, "applyPopupOpenChange");
function JLe(r, e, a, s) {
  const l = a.useState("isMountedByTrigger", r),
    u = EHt(r, a),
    p = Hr(b => {
      const g = a.select("open"),
        _ = a.select("activeTriggerId");
      if (_ === r) {
        const k = {
          activeTriggerElement: b,
          ...(g ? s : null)
        };
        a.update(k);
        return;
      }
      if (_ == null && g) {
        const k = {
          activeTriggerId: r ?? null,
          activeTriggerElement: b,
          ...s
        };
        a.update(k);
      }
    }),
    m = Hr(b => {
      u(b), b && p(b);
    });
  return Lr(() => (m(e.current), () => m(null)), [m, e, a, r]), Lr(() => {
    if (l) {
      const b = {
        activeTriggerElement: e.current,
        ...s
      };
      a.update(b);
    }
  }, [l, a, e, ...Object.values(s)]), {
    registerTrigger: m,
    isMountedByThisTrigger: l
  };
}
i(JLe, "useTriggerDataForwarding");
function QLe(r, e = {}) {
  const {
      closeOnActiveTriggerUnmount: a = !1
    } = e,
    s = UVn.useRef(null),
    l = r.useState("open"),
    u = r.useState("triggerCount"),
    p = r.useState("activeTriggerId"),
    m = r.useState("activeTriggerElement");
  Lr(() => {
    if (!l) {
      s.current = null, r.state.triggerCount !== 0 && r.set("triggerCount", 0);
      return;
    }
    const b = r.context.triggerElements.size,
      g = {};
    r.state.triggerCount !== b && (g.triggerCount = b);
    const _ = r.select("activeTriggerId");
    let k = null;
    if (_) {
      const x = r.context.triggerElements.getById(_);
      if (x) s.current = _, x !== r.state.activeTriggerElement && (g.activeTriggerElement = x);else {
        for (const [C, E] of r.context.triggerElements.entries()) if (E === r.state.activeTriggerElement) {
          g.activeTriggerId = C, g.activeTriggerElement = E, s.current = C;
          break;
        }
        g.activeTriggerId === void 0 && (s.current === _ ? k = _ : s.current = null);
      }
    } else s.current = null;
    if (!k && !_ && b === 1) {
      const x = r.context.triggerElements.entries().next();
      if (!x.done) {
        const [C, E] = x.value;
        g.activeTriggerId = C, g.activeTriggerElement = E, s.current = C;
      }
    }
    (g.triggerCount !== void 0 || g.activeTriggerId !== void 0 || g.activeTriggerElement !== void 0) && r.update(g), k && a && queueMicrotask(() => {
      if (r.select("open") && r.select("activeTriggerId") === k && !r.context.triggerElements.getById(k)) {
        const x = Yi(fr.none);
        r.setOpen(!1, x), x.isCanceled || r.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [l, r, u, p, m, a]);
}
i(QLe, "useImplicitActiveTrigger");
function eDe(r, e, a, s) {
  const {
      mounted: l,
      setMounted: u,
      transitionStatus: p
    } = xw(r, !1, !1, s),
    m = e.useState("preventUnmountingOnClose"),
    b = r ? !1 : m;
  e.useSyncedValues({
    mounted: l,
    transitionStatus: p,
    preventUnmountingOnClose: b
  });
  const g = Hr(() => {
    u(!1), e.update({
      activeTriggerId: null,
      activeTriggerElement: null,
      mounted: !1,
      preventUnmountingOnClose: !1
    }), a?.(), e.context.onOpenChangeComplete?.(!1);
  });
  return jb({
    enabled: l && !r && !b,
    open: r,
    ref: e.context.popupRef,
    onComplete() {
      r || g();
    }
  }), {
    forceUnmount: g,
    transitionStatus: p
  };
}
i(eDe, "useOpenStateTransitions");
function tDe(r, e) {
  r.useSyncedValues(e), Lr(() => () => {
    r.update({
      activeTriggerProps: yl,
      inactiveTriggerProps: yl,
      popupProps: yl
    });
  }, [r]);
}
i(tDe, "usePopupInteractionProps");
var Ebe;
function FRr(r) {
  Ebe ?? (Ebe = new WeakMap());
  let e = Ebe.get(r);
  return e || (e = new WeakMap(), Ebe.set(r, e)), e;
}
i(FRr, "getDevElementIds");
var ORr = class {
  constructor() {
    this.idMap = new Map();
  }
  add(e, a) {
    {
      const s = FRr(this),
        l = s.get(a);
      if (l !== void 0 && l !== e) throw new Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
      const u = this.idMap.get(e);
      u !== void 0 && u !== a && s.delete(u), s.set(a, e);
    }
    this.idMap.set(e, a);
  }
  delete(e) {
    {
      const a = this.idMap.get(e);
      a !== void 0 && Ebe?.get(this)?.delete(a);
    }
    this.idMap.delete(e);
  }
  hasElement(e) {
    for (const a of this.idMap.values()) if (a === e) return !0;
    return !1;
  }
  hasMatchingElement(e) {
    for (const a of this.idMap.values()) if (e(a)) return !0;
    return !1;
  }
  getById(e) {
    return this.idMap.get(e);
  }
  entries() {
    return this.idMap.entries();
  }
  elements() {
    return this.idMap.values();
  }
  get size() {
    return this.idMap.size;
  }
};
i(ORr, "PopupTriggerMap");
var Aq = ORr;
Ol();
function nDe(r, e, a = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new kHt({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: r,
      floatingId: e,
      syncOnly: !0,
      nested: a,
      onOpenChange: void 0
    }),
    floatingId: e,
    triggerCount: 0,
    preventUnmountingOnClose: !1,
    payload: void 0,
    activeTriggerId: null,
    activeTriggerElement: null,
    triggerIdProp: void 0,
    popupElement: null,
    positionerElement: null,
    activeTriggerProps: yl,
    inactiveTriggerProps: yl,
    popupProps: yl
  };
}
i(nDe, "createInitialPopupStoreState");
var Abe = i(r => r.triggerIdProp ?? r.activeTriggerId, "activeTriggerIdSelector"),
  IHt = i(r => r.openProp ?? r.open, "openSelector"),
  zRr = i(r => (r.popupElement?.id ?? r.floatingId) || void 0, "popupIdSelector");
function NHt(r, e) {
  return e !== void 0 && IHt(r) && Abe(r) === e;
}
i(NHt, "triggerOwnsOpenPopup");
function BRr(r, e) {
  return NHt(r, e) ? !0 : e !== void 0 && IHt(r) && Abe(r) == null && r.triggerCount === 1;
}
i(BRr, "triggerOwnsOpenPopupOrIsOnlyTrigger");
var RHt = {
  open: IHt,
  mounted: i(r => r.mounted, "mounted"),
  transitionStatus: i(r => r.transitionStatus, "transitionStatus"),
  floatingRootContext: i(r => r.floatingRootContext, "floatingRootContext"),
  triggerCount: i(r => r.triggerCount, "triggerCount"),
  preventUnmountingOnClose: i(r => r.preventUnmountingOnClose, "preventUnmountingOnClose"),
  payload: i(r => r.payload, "payload"),
  activeTriggerId: Abe,
  activeTriggerElement: i(r => r.mounted ? r.activeTriggerElement : null, "activeTriggerElement"),
  popupId: zRr,
  isTriggerActive: i((r, e) => e !== void 0 && Abe(r) === e, "isTriggerActive"),
  isOpenedByTrigger: i((r, e) => NHt(r, e), "isOpenedByTrigger"),
  isMountedByTrigger: i((r, e) => e !== void 0 && Abe(r) === e && r.mounted, "isMountedByTrigger"),
  triggerProps: i((r, e) => e ? r.activeTriggerProps : r.inactiveTriggerProps, "triggerProps"),
  triggerPopupId: i((r, e) => BRr(r, e) ? zRr(r) : void 0, "triggerPopupId"),
  popupProps: i(r => r.popupProps, "popupProps"),
  popupElement: i(r => r.popupElement, "popupElement"),
  positionerElement: i(r => r.positionerElement, "positionerElement")
};
Ol();
function rDe(r) {
  const e = VVn.useCallback(s => r === void 0 ? ec : r.subscribeStore(s), [r]),
    a = VVn.useCallback(() => r === void 0 ? void 0 : r.store, [r]);
  return CTe(e, a, () => r?.serverStore);
}
i(rDe, "usePopupHandleStore");
function MHt(r) {
  const {
      open: e = !1,
      onOpenChange: a,
      elements: s = {}
    } = r,
    l = aP(),
    u = HP() != null;
  {
    const m = s.reference;
    m && !Bo(m) && console.error("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `context.setPositionReference()`", "instead.");
  }
  const p = Km(() => new kHt({
    open: e,
    transitionStatus: void 0,
    onOpenChange: a,
    referenceElement: s.reference ?? null,
    floatingElement: s.floating ?? null,
    triggerElements: new Aq(),
    floatingId: l,
    syncOnly: !1,
    nested: u
  })).current;
  return Lr(() => {
    const m = {
      open: e,
      floatingId: l
    };
    s.reference !== void 0 && (m.referenceElement = s.reference, m.domReferenceElement = Bo(s.reference) ? s.reference : null), s.floating !== void 0 && (m.floatingElement = s.floating), p.update(m);
  }, [e, l, s.reference, s.floating, p]), p.context.onOpenChange = a, p.context.nested = u, p;
}
i(MHt, "useFloatingRootContext");
function qRr(r) {
  return URr(r, r.rootContext);
}
i(qRr, "useBaseUIFloating");
function URr(r, e) {
  const {
      nodeId: a,
      externalTree: s
    } = r,
    l = e.useState("referenceElement"),
    u = e.useState("floatingElement"),
    p = e.useState("domReferenceElement"),
    m = e.useState("open"),
    b = e.useState("floatingId"),
    [g, _] = E4.useState(null),
    [k, x] = E4.useState(void 0),
    [C, E] = E4.useState(void 0),
    A = E4.useRef(null),
    $ = VP(s),
    I = E4.useMemo(() => ({
      reference: l,
      floating: u,
      domReference: p
    }), [l, u, p]),
    R = _$t({
      ...r,
      elements: {
        ...I,
        ...(g && {
          reference: g
        })
      }
    }),
    M = Bo(k) ? k : null,
    P = C === void 0 ? e.state.floatingElement : C;
  e.useSyncedValue("referenceElement", k ?? null), e.useSyncedValue("domReferenceElement", k === void 0 ? p : M), e.useSyncedValue("floatingElement", P);
  const j = E4.useCallback(H => {
      const Z = Bo(H) ? {
        getBoundingClientRect: i(() => H.getBoundingClientRect(), "getBoundingClientRect"),
        getClientRects: i(() => H.getClientRects(), "getClientRects"),
        contextElement: H
      } : H;
      _(Z), R.refs.setReference(Z);
    }, [R.refs]),
    L = E4.useCallback(H => {
      (Bo(H) || H === null) && (A.current = H, x(H)), (Bo(R.refs.reference.current) || R.refs.reference.current === null || H !== null && !Bo(H)) && R.refs.setReference(H);
    }, [R.refs, x]),
    z = E4.useCallback(H => {
      E(H), R.refs.setFloating(H);
    }, [R.refs]),
    B = E4.useMemo(() => ({
      ...R.refs,
      setReference: L,
      setFloating: z,
      setPositionReference: j,
      domReference: A
    }), [R.refs, L, z, j]),
    F = E4.useMemo(() => ({
      ...R.elements,
      domReference: p
    }), [R.elements, p]),
    q = E4.useMemo(() => ({
      ...R,
      dataRef: e.context.dataRef,
      open: m,
      onOpenChange: e.setOpen,
      events: e.context.events,
      floatingId: b,
      refs: B,
      elements: F,
      nodeId: a,
      rootStore: e
    }), [R, B, F, a, e, m, b]);
  return Lr(() => {
    p && (A.current = p);
  }, [p]), Lr(() => {
    e.context.dataRef.current.floatingContext = q;
    const H = $?.nodesRef.current.find(Z => Z.id === a);
    H && (H.context = q);
  }), E4.useMemo(() => ({
    ...R,
    context: q,
    refs: B,
    elements: F,
    rootStore: e
  }), [R, B, F, q, e]);
}
i(URr, "useFloatingWithStore"), Gp(), ou(), Hc(), tc();
var PHt = tf.os.mac && tf.engine.webkit;
function iDe(r, e = {}) {
  const {
      enabled: a = !0,
      delay: s
    } = e,
    l = "rootStore" in r ? r.rootStore : r,
    {
      events: u,
      dataRef: p
    } = l.context,
    m = Dz.useRef(!1),
    b = Dz.useRef(null),
    g = Dz.useRef(!0),
    _ = ef();
  Dz.useEffect(() => {
    const x = l.select("domReferenceElement");
    if (!a) return;
    const C = nd(x);
    function E() {
      const I = l.select("domReferenceElement");
      !l.select("open") && bc(I) && I === P0(wc(I)) && (m.current = !0, b.current = I);
    }
    i(E, "onBlur");
    function A() {
      g.current = !0;
    }
    i(A, "onKeyDown");
    function $() {
      g.current = !1;
    }
    return i($, "onPointerDown"), UC(Vc(C, "blur", E), PHt && Vc(C, "keydown", A, !0), PHt && Vc(C, "pointerdown", $, !0));
  }, [l, a]), Dz.useEffect(() => {
    if (!a) return;
    function x(C) {
      if (C.reason === fr.triggerPress || C.reason === fr.escapeKey) {
        const E = l.select("domReferenceElement");
        Bo(E) && (b.current = E, m.current = !0);
      }
    }
    return i(x, "onOpenChangeLocal"), u.on("openchange", x), () => {
      u.off("openchange", x);
    };
  }, [u, a, l]);
  const k = Dz.useMemo(() => {
    function x() {
      m.current = !1, b.current = null;
    }
    return i(x, "resetBlockedFocus"), {
      onMouseLeave() {
        x();
      },
      onFocus(C) {
        const E = C.currentTarget;
        if (m.current) {
          if (b.current === E) return;
          x();
        }
        const A = Mf(C.nativeEvent);
        if (Bo(A)) {
          if (PHt && !C.relatedTarget) {
            if (!g.current && !bbe(A)) return;
          } else if (!zNr(A)) return;
        }
        const $ = gbe(C.relatedTarget, l.context.triggerElements),
          {
            nativeEvent: I,
            currentTarget: R
          } = C,
          M = typeof s == "function" ? s() : s;
        if (l.select("open") && $ || M === 0 || M === void 0) {
          l.setOpen(!0, Yi(fr.triggerFocus, I, R));
          return;
        }
        _.start(M, () => {
          m.current || l.setOpen(!0, Yi(fr.triggerFocus, I, R));
        });
      },
      onBlur(C) {
        x();
        const E = C.relatedTarget,
          A = C.nativeEvent,
          $ = Bo(E) && E.hasAttribute(DQ("focus-guard")) && E.getAttribute("data-type") === "outside";
        _.start(0, () => {
          const I = l.select("domReferenceElement"),
            R = P0(wc(I));
          !E && R === I || Fa(p.current.floatingContext?.refs.floating.current, R) || Fa(I, R) || $ || gbe(E ?? R, l.context.triggerElements) || l.setOpen(!1, Yi(fr.triggerFocus, A));
        });
      }
    };
  }, [p, s, l, _]);
  return Dz.useMemo(() => a ? {
    reference: k,
    trigger: k
  } : {}, [a, k]);
}
i(iDe, "useFocus"), Co(), Gp(), yc(), ou(), Hc(), tc(), b1();
var GRr = class zdi {
  constructor() {
    Ye(this, "dispose", i(() => {
      this.openChangeTimeout.clear(), this.restTimeout.clear();
    }, "dispose")), Ye(this, "disposeEffect", i(() => this.dispose, "disposeEffect")), this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new T$(), this.restTimeout = new T$(), this.handleCloseOptions = void 0;
  }
  static create() {
    return new zdi();
  }
};
i(GRr, "HoverInteraction");
var N8i = GRr,
  aDe = new WeakMap();
function Tbe(r) {
  if (!r.performedPointerEventsMutation) return;
  const e = r.pointerEventsScopeElement;
  e && aDe.get(e) === r && (r.pointerEventsScopeElement?.style.removeProperty("pointer-events"), r.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), r.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), aDe.delete(e)), r.performedPointerEventsMutation = !1, r.pointerEventsScopeElement = null, r.pointerEventsReferenceElement = null, r.pointerEventsFloatingElement = null;
}
i(Tbe, "clearSafePolygonPointerEventsMutation");
function jHt(r, e) {
  const {
      scopeElement: a,
      referenceElement: s,
      floatingElement: l
    } = e,
    u = aDe.get(a);
  u && u !== r && Tbe(u), Tbe(r), r.performedPointerEventsMutation = !0, r.pointerEventsScopeElement = a, r.pointerEventsReferenceElement = s, r.pointerEventsFloatingElement = l, aDe.set(a, r), a.style.pointerEvents = "none", s.style.pointerEvents = "auto", l.style.pointerEvents = "auto";
}
i(jHt, "applySafePolygonPointerEventsMutation");
function oDe(r) {
  const e = r.context.dataRef.current,
    a = Km(() => e.hoverInteractionState ?? N8i.create()).current;
  return e.hoverInteractionState || (e.hoverInteractionState = a), NLe(e.hoverInteractionState.disposeEffect), e.hoverInteractionState;
}
i(oDe, "useHoverInteractionSharedState");