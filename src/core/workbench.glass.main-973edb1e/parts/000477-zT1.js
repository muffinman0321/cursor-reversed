function zT1(t, e, n) {
  const {
    lines: i,
    fallback: r
  } = sTh(t.getClientRects());
  if (i.length < 2) return null;
  const s = n?.x,
    o = n?.y,
    a = e[0];
  if (n?.lineIndex != null && i[n.lineIndex]) return aTh(i[n.lineIndex]);
  if (s != null && o != null) {
    const f = oTh(i, s, o);
    if (f !== -1) return aTh(i[f]);
  }
  if (i.length === 2 && i[0].left > i[1].right && s != null && o != null) return r;
  if (a === "t" || a === "b") {
    const f = i[0],
      g = i[i.length - 1],
      _ = a === "t" ? f : g;
    return HNr(_.left, f.top, _.right, g.bottom);
  }
  const l = a === "l";
  let c = i[0].left,
    u = i[0].right,
    d = l ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY,
    h = i[0],
    p = i[0];
  for (const f of i) {
    c = Math.min(c, f.left), u = Math.max(u, f.right);
    const g = l ? f.left : f.right;
    l && g < d || !l && g > d ? (d = g, h = f, p = f) : g === d && (p = f);
  }
  return HNr(c, h.top, u, p.bottom);
}
function VT1(t) {
  return "contextElement" in t && t.contextElement ? t.contextElement : Vb(t) ? t : void 0;
}
function KT1(t, e) {
  function n(r) {
    lTh(t, r.currentTarget, r.clientX, r.clientY);
  }
  function i(r) {
    e || n(r);
  }
  return {
    onFocus() {
      t.current = void 0;
    },
    onMouseEnter: i,
    onMouseMove: i
  };
}
function lTh(t, e, n, i) {
  const r = qT1(e, n, i);
  return t.current = r, r;
}
function YT1(t) {
  return {
    name: "inline",
    async fn(e) {
      const n = e.elements.reference;
      if (typeof n?.getClientRects != "function") return {};
      const i = VT1(n),
        r = t.current,
        s = r?.element === n || r?.element === i ? r : void 0,
        o = zT1(n, e.placement, s);
      if (!o || typeof e.platform.getElementRects != "function") return {};
      const a = await e.platform.getElementRects({
        reference: {
          contextElement: i,
          getBoundingClientRect() {
            return o;
          }
        },
        floating: e.elements.floating,
        strategy: e.strategy
      });
      return e.rects.reference.x === a.reference.x && e.rects.reference.y === a.reference.y && e.rects.reference.width === a.reference.width && e.rects.reference.height === a.reference.height ? {} : {
        reset: {
          rects: a
        }
      };
    }
  };
}
var bla = L({
    "inlineRect.js"() {
      E(), tC();
    }
  }),
  cTh,
  uTh,
  WNr,
  phi,
  GNr = L({
    "popupHandle.js"() {
      E(), Mk(), tWe(), WS(), Kb(), cTh = Object.defineProperty, uTh = (t, e, n) => e in t ? cTh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, WNr = (t, e, n) => uTh(t, typeof e != "symbol" ? e + "" : e, n), phi = class {
        constructor(t, e, n = !0) {
          WNr(this, "attachedStores", []), WNr(this, "attachedStoreValue", null), WNr(this, "storeListeners", new Set()), this.fallbackStore = t, this.componentName = e, this.throwOnMissingTrigger = n;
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
        subscribeStore(t) {
          return this.storeListeners.add(t), () => {
            this.storeListeners.delete(t);
          };
        }
        attachStore(t) {
          if (this.attachedStores.push(t), this.setActiveStore(t), process.env.NODE_ENV !== "production" && this.attachedStores.length > 1) {
            const e = this;
            (e.overlapWarningFrame ?? (e.overlapWarningFrame = o_e.create())).request(() => {
              this.attachedStores.length > 1 && console.warn("Base UI: A handle is attached to more than one mounted root at the same time. The most recently mounted root takes over and the previous one stops being controlled by the handle. A handle should be used by a single root that stays mounted for the lifetime of the handle.");
            });
          }
          return () => {
            const e = this.attachedStores.lastIndexOf(t);
            e !== -1 && this.attachedStores.splice(e, 1), this.setActiveStore(this.attachedStores[this.attachedStores.length - 1] ?? null);
          };
        }
        setActiveStore(t) {
          this.attachedStoreValue !== t && (this.attachedStoreValue = t, this.storeListeners.forEach(e => {
            e();
          }));
        }
        openByTrigger(t) {
          const e = this.attachedStore;
          if (e === null) {
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open() was called while no root using this handle is mounted. The call was ignored; mount a root with this handle before opening it imperatively.`);
            return;
          }
          let n;
          if (t) {
            for (let i = this.attachedStores.length - 1; i >= 0 && !n; i -= 1) n = this.attachedStores[i].context.triggerElements.getById(t);
            n ?? (n = this.fallbackStore.context.triggerElements.getById(t));
          }
          if (t && !n) {
            if (this.throwOnMissingTrigger) throw new Error(process.env.NODE_ENV !== "production" ? `Base UI: ${this.componentName}Handle.open() was called with the trigger id "${t}", but no matching trigger is registered with this handle. An anchored popup cannot open without a trigger to anchor to. Pass the id of a mounted ${this.componentName}.Trigger that has this handle set on its "handle" prop.` : N1(99, this.componentName, t, this.componentName));
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open: No trigger found with id "${t}". The popup will open, but the trigger will not be associated with it.`);
          }
          e.setOpen(!0, fp(Rit, void 0, n));
        }
        closePopup() {
          const t = this.attachedStore;
          if (t === null) {
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.close() was called while no root using this handle is mounted. The call was ignored.`);
            return;
          }
          t.setOpen(!1, fp(Rit));
        }
      };
    }
  }),
  dTh,
  hTh,
  qNr,
  pTh,
  zNr,
  yla = L({
    "FloatingRootStore.js"() {
      E(), vCh(), Ait(), Loe(), dTh = Object.defineProperty, hTh = (t, e, n) => e in t ? dTh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, qNr = (t, e, n) => hTh(t, typeof e != "symbol" ? e + "" : e, n), pTh = {
        open: t => t.open,
        transitionStatus: t => t.transitionStatus,
        domReferenceElement: t => t.domReferenceElement,
        referenceElement: t => t.positionReference ?? t.referenceElement,
        floatingElement: t => t.floatingElement,
        floatingId: t => t.floatingId
      }, zNr = class extends ZHe {
        constructor(t) {
          const {
            syncOnly: e,
            nested: n,
            onOpenChange: i,
            triggerElements: r,
            ...s
          } = t;
          super({
            ...s,
            positionReference: s.referenceElement,
            domReferenceElement: s.referenceElement
          }, {
            onOpenChange: i,
            dataRef: {
              current: {}
            },
            events: gCh(),
            nested: n,
            triggerElements: r
          }, pTh), qNr(this, "syncOpenEvent", (o, a) => {
            (!o || !this.state.open || a != null && IC1(a)) && (this.context.dataRef.current.openEvent = o ? a : void 0);
          }), qNr(this, "dispatchOpenChange", (o, a) => {
            this.syncOpenEvent(o, a.event);
            const l = {
              open: o,
              reason: a.reason,
              nativeEvent: a.event,
              nested: this.context.nested,
              triggerElement: a.trigger
            };
            this.context.events.emit("openchange", l);
          }), qNr(this, "setOpen", (o, a) => {
            if (this.syncOnly) {
              this.context.onOpenChange?.(o, a);
              return;
            }
            this.dispatchOpenChange(o, a), this.context.onOpenChange?.(o, a);
          }), this.syncOnly = e;
        }
      };
    }
  });
import * as XT1 from "./react-runtime/react/esm-index-production.js";
function mTh(t) {
  const {
      popupStore: e,
      treatPopupAsFloatingElement: n = !1,
      floatingRootContext: i,
      floatingId: r,
      nested: s,
      onOpenChange: o
    } = t,
    a = e.useState("open"),
    l = e.useState("activeTriggerElement"),
    c = e.useState(n ? "popupElement" : "positionerElement"),
    u = e.context.triggerElements,
    d = o,
    h = XT1.useRef(null);
  i === void 0 && h.current === null && (h.current = new zNr({
    open: a,
    transitionStatus: void 0,
    referenceElement: l,
    floatingElement: c,
    triggerElements: u,
    onOpenChange: d,
    floatingId: r,
    syncOnly: !0,
    nested: s
  }));
  const p = i ?? h.current;
  return e.useSyncedValue("floatingId", r), Ru(() => {
    const f = {
      open: a,
      floatingId: r,
      referenceElement: l,
      floatingElement: c
    };
    Vb(l) && (f.domReferenceElement = l), p.state.positionReference === p.state.referenceElement && (f.positionReference = l), p.update(f);
  }, [a, r, l, c, p]), p.context.onOpenChange = d, p.context.nested = s, p;
}
var fTh = L({
  "useSyncedFloatingRootContext.js"() {
    E(), Kv(), tC(), yla();
  }
});
import * as gTh from "./react-runtime/react/esm-index-production.js";
function VRe(t, e = !1, n = !1, i = !1) {
  const [r, s] = gTh.useState(t && e ? "idle" : void 0),
    [o, a] = gTh.useState(t && !i);
  return t && !o && (a(!0), s("starting")), !t && o && r !== "ending" && !n && s("ending"), !t && !o && r === "ending" && s(void 0), Ru(() => {
    if (!t && o && r !== "ending" && n) {
      const l = o_e.request(() => {
        s("ending");
      });
      return () => {
        o_e.cancel(l);
      };
    }
  }, [t, o, r, n]), Ru(() => {
    if (!t || e) return;
    const l = o_e.request(() => {
      s(void 0);
    });
    return () => {
      o_e.cancel(l);
    };
  }, [e, t]), Ru(() => {
    if (!t || !e) return;
    t && o && r !== "idle" && s("starting");
    const l = o_e.request(() => {
      s("idle");
    });
    return () => {
      o_e.cancel(l);
    };
  }, [e, t, o, r]), {
    mounted: o,
    setMounted: a,
    transitionStatus: r
  };
}
var KRe = L({
  "useTransitionStatus.js"() {
    E(), Kv(), tWe();
  }
});
import * as vTh from "./react-runtime/react-dom/esm-index-production.js";
function QT1(t) {
  if (!fhi) {
    const e = [];
    fhi = e, queueMicrotask(() => {
      fhi = null, vTh.flushSync(() => {
        for (const n of e) n();
      });
    });
  }
  fhi.push(t);
}
function mhi(t, e = !1, n = !1) {
  const i = WUt();
  return Uc((r, s = null) => {
    i.cancel();
    const o = Nit(t);
    if (o == null) return;
    const a = o,
      l = () => {
        if (!n) {
          vTh.flushSync(r);
          return;
        }
        QT1(() => {
          s?.aborted || r();
        });
      };
    if (typeof a.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      r();
      return;
    }
    function c() {
      Promise.all(a.getAnimations().map(u => u.finished)).then(() => {
        s?.aborted || l();
      }, () => {
        if (s?.aborted) return;
        if (a.getAnimations().some(d => d.pending || d.playState !== "finished")) {
          c();
          return;
        }
        l();
      });
    }
    if (e) {
      const u = J3r;
      if (!a.hasAttribute(u)) {
        i.request(c);
        return;
      }
      const d = new MutationObserver(() => {
        a.hasAttribute(u) || (d.disconnect(), c());
      });
      d.observe(a, {
        attributes: !0,
        attributeFilter: [u]
      }), s?.addEventListener("abort", () => d.disconnect(), {
        once: !0
      });
      return;
    }
    i.request(c);
  });
}
var fhi,
  ghi = L({
    "useAnimationsFinished.js"() {
      E(), tWe(), L1(), SCh(), baa(), fhi = null;
    }
  });
import * as ZT1 from "./react-runtime/react/esm-index-production.js";
function OZ(t) {
  const {
      enabled: e = !0,
      open: n,
      ref: i,
      batch: r = !1,
      onComplete: s
    } = t,
    o = Uc(s),
    a = mhi(i, n, r);
  ZT1.useEffect(() => {
    if (!e) return;
    const l = new AbortController();
    return a(o, l.signal), () => {
      l.abort();
    };
  }, [e, n, o, a]);
}
var FZ = L({
  "useOpenChangeComplete.js"() {
    E(), L1(), ghi();
  }
});
import * as _Th from "./react-runtime/react/esm-index-production.js";
import * as JT1 from "./react-runtime/react-dom/esm-index-production.js";
function bTh(t) {
  return e => e === "touch" ? t.current : !0;
}
function VNr(t, e = !1) {
  const n = OSt(),
    i = Mit() != null,
    r = pB(() => t(n, i)).current;
  return mTh({
    popupStore: r,
    treatPopupAsFloatingElement: e,
    floatingRootContext: r.state.floatingRootContext,
    floatingId: n,
    nested: i,
    onOpenChange: r.setOpen
  }), r;
}
function vhi({
  handle: t,
  store: e
}) {
  return Ru(() => t.attachStore(e), [t, e]), null;
}
function yTh(t) {
  const e = t.context.triggerElements.size;
  t.select("open") && t.state.triggerCount !== e && t.set("triggerCount", e);
}
function STh(t, e) {
  const n = _Th.useRef(null);
  return Uc(i => {
    const r = n.current;
    if (r !== null) {
      if (r.element === i && r.store === e && r.id === t) return;
      n.current = null;
      const s = r.store;
      s.context.triggerElements.getById(r.id) === r.element && (s.context.triggerElements.delete(r.id), yTh(s));
    }
    i !== null && t !== void 0 && (n.current = {
      store: e,
      id: t,
      element: i
    }, e.context.triggerElements.add(t, i), yTh(e));
  });
}
function KNr(t, e, n, i = !1) {
  let r = t.preventUnmountingOnClose;
  e ? r = !1 : i && (r = !0);
  const s = n?.id ?? null;
  let o = t.activeTriggerId,
    a = t.activeTriggerElement;
  return (s || e) && (o = s, a = n ?? null), {
    open: e,
    preventUnmountingOnClose: r,
    activeTriggerId: o,
    activeTriggerElement: a
  };
}
function Sla(t) {
  let e = !1;
  return t.preventUnmountOnClose = () => {
    e = !0;
  }, () => e;
}
function kTh(t, e, n, i = {}) {
  const r = n.reason,
    s = r === C4,
    o = e && r === qUt,
    a = !e && (r === qRe || r === KSt),
    l = Sla(n);
  if (t.context.onOpenChange?.(e, n), n.isCanceled) return;
  i.onBeforeDispatch?.(), t.state.floatingRootContext.dispatchOpenChange(e, n);
  const c = () => {
    const u = KNr(t.state, e, n.trigger, l()),
      d = {
        ...i.extraState,
        ...u
      };
    o ? d.instantType = "focus" : a ? d.instantType = "dismiss" : s && (d.instantType = void 0), t.update(d);
  };
  s ? JT1.flushSync(c) : c();
}
function _hi(t, e, n, i) {
  const r = n.useState("isMountedByTrigger", t),
    s = STh(t, n),
    o = Uc(l => {
      const c = n.select("open"),
        u = n.select("activeTriggerId");
      if (u === t) {
        const d = {
          activeTriggerElement: l,
          ...(c ? i : null)
        };
        n.update(d);
        return;
      }
      if (u == null && c) {
        const d = {
          activeTriggerId: t ?? null,
          activeTriggerElement: l,
          ...i
        };
        n.update(d);
      }
    }),
    a = Uc(l => {
      s(l), l && o(l);
    });
  return Ru(() => (a(e.current), () => a(null)), [a, e, n, t]), Ru(() => {
    if (r) {
      const l = {
        activeTriggerElement: e.current,
        ...i
      };
      n.update(l);
    }
  }, [r, n, e, ...Object.values(i)]), {
    registerTrigger: a,
    isMountedByThisTrigger: r
  };
}
function bhi(t, e = {}) {
  const {
      closeOnActiveTriggerUnmount: n = !1
    } = e,
    i = _Th.useRef(null),
    r = t.useState("open"),
    s = t.useState("triggerCount"),
    o = t.useState("activeTriggerId"),
    a = t.useState("activeTriggerElement");
  Ru(() => {
    if (!r) {
      i.current = null, t.state.triggerCount !== 0 && t.set("triggerCount", 0);
      return;
    }
    const l = t.context.triggerElements.size,
      c = {};
    t.state.triggerCount !== l && (c.triggerCount = l);
    const u = t.select("activeTriggerId");
    let d = null;
    if (u) {
      const h = t.context.triggerElements.getById(u);
      if (h) i.current = u, h !== t.state.activeTriggerElement && (c.activeTriggerElement = h);else {
        for (const [p, f] of t.context.triggerElements.entries()) if (f === t.state.activeTriggerElement) {
          c.activeTriggerId = p, c.activeTriggerElement = f, i.current = p;
          break;
        }
        c.activeTriggerId === void 0 && (i.current === u ? d = u : i.current = null);
      }
    } else i.current = null;
    if (!d && !u && l === 1) {
      const h = t.context.triggerElements.entries().next();
      if (!h.done) {
        const [p, f] = h.value;
        c.activeTriggerId = p, c.activeTriggerElement = f, i.current = p;
      }
    }
    (c.triggerCount !== void 0 || c.activeTriggerId !== void 0 || c.activeTriggerElement !== void 0) && t.update(c), d && n && queueMicrotask(() => {
      if (t.select("open") && t.select("activeTriggerId") === d && !t.context.triggerElements.getById(d)) {
        const h = fp(ZN);
        t.setOpen(!1, h), h.isCanceled || t.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [r, t, s, o, a, n]);
}
function yhi(t, e, n, i) {
  const {
      mounted: r,
      setMounted: s,
      transitionStatus: o
    } = VRe(t, !1, !1, i),
    a = e.useState("preventUnmountingOnClose"),
    l = t ? !1 : a;
  e.useSyncedValues({
    mounted: r,
    transitionStatus: o,
    preventUnmountingOnClose: l
  });
  const c = Uc(() => {
    s(!1), e.update({
      activeTriggerId: null,
      activeTriggerElement: null,
      mounted: !1,
      preventUnmountingOnClose: !1
    }), n?.(), e.context.onOpenChangeComplete?.(!1);
  });
  return OZ({
    enabled: r && !t && !l,
    open: t,
    ref: e.context.popupRef,
    onComplete() {
      t || c();
    }
  }), {
    forceUnmount: c,
    transitionStatus: o
  };
}
function Shi(t, e) {
  t.useSyncedValues(e), Ru(() => () => {
    t.update({
      activeTriggerProps: SA,
      inactiveTriggerProps: SA,
      popupProps: SA
    });
  }, [t]);
}
function wTh(t, e) {
  Ru(() => {
    !e && t.state.openMethod !== null && t.set("openMethod", null);
  }, [e, t]), Ru(() => () => {
    t.state.openMethod !== null && t.set("openMethod", null);
  }, [t]);
}
var YSt,
  Xj = L({
    "popupStoreUtils.js"() {
      E(), kE(), OUt(), L1(), Kv(), $Y(), Z3r(), whe(), fTh(), KRe(), FZ(), WS(), Kb(), YSt = {
        tabIndex: -1,
        [X3r]: ""
      };
    }
  });
function eE1(t) {
  khi ?? (khi = new WeakMap());
  let e = khi.get(t);
  return e || (e = new WeakMap(), khi.set(t, e)), e;
}
var khi,
  n5e,
  w1n = L({
    "popupTriggerMap.js"() {
      E(), n5e = class {
        constructor() {
          this.idMap = new Map();
        }
        add(t, e) {
          if (process.env.NODE_ENV !== "production") {
            const n = eE1(this),
              i = n.get(e);
            if (i !== void 0 && i !== t) throw new Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
            const r = this.idMap.get(t);
            r !== void 0 && r !== e && n.delete(r), n.set(e, t);
          }
          this.idMap.set(t, e);
        }
        delete(t) {
          if (process.env.NODE_ENV !== "production") {
            const e = this.idMap.get(t);
            e !== void 0 && khi?.get(this)?.delete(e);
          }
          this.idMap.delete(t);
        }
        hasElement(t) {
          for (const e of this.idMap.values()) if (e === t) return !0;
          return !1;
        }
        hasMatchingElement(t) {
          for (const e of this.idMap.values()) if (t(e)) return !0;
          return !1;
        }
        getById(t) {
          return this.idMap.get(t);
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
    }
  });
function whi(t, e, n = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new zNr({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: t,
      floatingId: e,
      syncOnly: !0,
      nested: n,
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
    activeTriggerProps: SA,
    inactiveTriggerProps: SA,
    popupProps: SA
  };
}
function CTh(t, e) {
  return e !== void 0 && YNr(t) && C1n(t) === e;
}
function tE1(t, e) {
  return CTh(t, e) ? !0 : e !== void 0 && YNr(t) && C1n(t) == null && t.triggerCount === 1;
}
var C1n,
  YNr,
  kla,
  T1n,
  Chi = L({
    "store.js"() {
      E(), kE(), yla(), C1n = t => t.triggerIdProp ?? t.activeTriggerId, YNr = t => t.openProp ?? t.open, kla = t => (t.popupElement?.id ?? t.floatingId) || void 0, T1n = {
        open: YNr,
        mounted: t => t.mounted,
        transitionStatus: t => t.transitionStatus,
        floatingRootContext: t => t.floatingRootContext,
        triggerCount: t => t.triggerCount,
        preventUnmountingOnClose: t => t.preventUnmountingOnClose,
        payload: t => t.payload,
        activeTriggerId: C1n,
        activeTriggerElement: t => t.mounted ? t.activeTriggerElement : null,
        popupId: kla,
        isTriggerActive: (t, e) => e !== void 0 && C1n(t) === e,
        isOpenedByTrigger: (t, e) => CTh(t, e),
        isMountedByTrigger: (t, e) => e !== void 0 && C1n(t) === e && t.mounted,
        triggerProps: (t, e) => e ? t.activeTriggerProps : t.inactiveTriggerProps,
        triggerPopupId: (t, e) => tE1(t, e) ? kla(t) : void 0,
        popupProps: t => t.popupProps,
        popupElement: t => t.popupElement,
        positionerElement: t => t.positionerElement
      };
    }
  });
import * as TTh from "./react-runtime/react/esm-index-production.js";
function Thi(t) {
  const e = TTh.useCallback(i => t === void 0 ? eC : t.subscribeStore(i), [t]),
    n = TTh.useCallback(() => t === void 0 ? void 0 : t.store, [t]);
  return RUt.useSyncExternalStore(e, n, () => t?.serverStore);
}
var Ehi = L({
  "usePopupHandleStore.js"() {
    E(), O3r(), kE();
  }
});
function ETh(t) {
  const {
      open: e = !1,
      onOpenChange: n,
      elements: i = {}
    } = t,
    r = OSt(),
    s = Mit() != null;
  if (process.env.NODE_ENV !== "production") {
    const a = i.reference;
    a && !Vb(a) && console.error("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `context.setPositionReference()`", "instead.");
  }
  const o = pB(() => new zNr({
    open: e,
    transitionStatus: void 0,
    onOpenChange: n,
    referenceElement: i.reference ?? null,
    floatingElement: i.floating ?? null,
    triggerElements: new n5e(),
    floatingId: r,
    syncOnly: !1,
    nested: s
  })).current;
  return Ru(() => {
    const a = {
      open: e,
      floatingId: r
    };
    i.reference !== void 0 && (a.referenceElement = i.reference, a.domReferenceElement = Vb(i.reference) ? i.reference : null), i.floating !== void 0 && (a.floatingElement = i.floating), o.update(a);
  }, [e, r, i.reference, i.floating, o]), o.context.onOpenChange = n, o.context.nested = s, o;
}
var ITh = L({
  "useFloatingRootContext.js"() {
    E(), tC(), OUt(), Kv(), $Y(), whe(), yla(), w1n();
  }
});
import * as YRe from "./react-runtime/react/esm-index-production.js";
function nE1(t) {
  return iE1(t, t.rootContext);
}
function iE1(t, e) {
  const {
      nodeId: n,
      externalTree: i
    } = t,
    r = e.useState("referenceElement"),
    s = e.useState("floatingElement"),
    o = e.useState("domReferenceElement"),
    a = e.useState("open"),
    l = e.useState("floatingId"),
    [c, u] = YRe.useState(null),
    [d, h] = YRe.useState(void 0),
    [p, f] = YRe.useState(void 0),
    g = YRe.useRef(null),
    _ = Dit(i),
    b = YRe.useMemo(() => ({
      reference: r,
      floating: s,
      domReference: o
    }), [r, s, o]),
    y = tTh({
      ...t,
      elements: {
        ...b,
        ...(c && {
          reference: c
        })
      }
    }),
    S = Vb(d) ? d : null,
    k = p === void 0 ? e.state.floatingElement : p;
  e.useSyncedValue("referenceElement", d ?? null), e.useSyncedValue("domReferenceElement", d === void 0 ? o : S), e.useSyncedValue("floatingElement", k);
  const w = YRe.useCallback(N => {
      const O = Vb(N) ? {
        getBoundingClientRect: () => N.getBoundingClientRect(),
        getClientRects: () => N.getClientRects(),
        contextElement: N
      } : N;
      u(O), y.refs.setReference(O);
    }, [y.refs]),
    T = YRe.useCallback(N => {
      (Vb(N) || N === null) && (g.current = N, h(N)), (Vb(y.refs.reference.current) || y.refs.reference.current === null || N !== null && !Vb(N)) && y.refs.setReference(N);
    }, [y.refs, h]),
    I = YRe.useCallback(N => {
      f(N), y.refs.setFloating(N);
    }, [y.refs]),
    A = YRe.useMemo(() => ({
      ...y.refs,
      setReference: T,
      setFloating: I,
      setPositionReference: w,
      domReference: g
    }), [y.refs, T, I, w]),
    P = YRe.useMemo(() => ({
      ...y.elements,
      domReference: o
    }), [y.elements, o]),
    M = YRe.useMemo(() => ({
      ...y,
      dataRef: e.context.dataRef,
      open: a,
      onOpenChange: e.setOpen,
      events: e.context.events,
      floatingId: l,
      refs: A,
      elements: P,
      nodeId: n,
      rootStore: e
    }), [y, A, P, n, e, a, l]);
  return Ru(() => {
    o && (g.current = o);
  }, [o]), Ru(() => {
    e.context.dataRef.current.floatingContext = M;
    const N = _?.nodesRef.current.find(O => O.id === n);
    N && (N.context = M);
  }), YRe.useMemo(() => ({
    ...y,
    context: M,
    refs: A,
    elements: P,
    rootStore: e
  }), [y, A, P, M, e]);
}
var rE1 = L({
  "useFloating.js"() {
    E(), Kv(), k1n(), tC(), whe();
  }
});
import * as ejt from "./react-runtime/react/esm-index-production.js";
function wla(t, e = {}) {
  const {
      enabled: n = !0,
      delay: i
    } = e,
    r = "rootStore" in t ? t.rootStore : t,
    {
      events: s,
      dataRef: o
    } = r.context,
    a = ejt.useRef(!1),
    l = ejt.useRef(null),
    c = ejt.useRef(!0),
    u = $6();
  ejt.useEffect(() => {
    const h = r.select("domReferenceElement");
    if (!n) return;
    const p = _P(h);
    function f() {
      const b = r.select("domReferenceElement");
      !r.select("open") && MC(b) && b === qY(e0(b)) && (a.current = !0, l.current = b);
    }
    function g() {
      c.current = !0;
    }
    function _() {
      c.current = !1;
    }
    return JHe(Z0(p, "blur", f), XNr && Z0(p, "keydown", g, !0), XNr && Z0(p, "pointerdown", _, !0));
  }, [r, n]), ejt.useEffect(() => {
    if (!n) return;
    function h(p) {
      if (p.reason === qRe || p.reason === KSt) {
        const f = r.select("domReferenceElement");
        Vb(f) && (l.current = f, a.current = !0);
      }
    }
    return s.on("openchange", h), () => {
      s.off("openchange", h);
    };
  }, [s, n, r]);
  const d = ejt.useMemo(() => {
    function h() {
      a.current = !1, l.current = null;
    }
    return {
      onMouseLeave() {
        h();
      },
      onFocus(p) {
        const f = p.currentTarget;
        if (a.current) {
          if (l.current === f) return;
          h();
        }
        const g = U6(p.nativeEvent);
        if (Vb(g)) {
          if (XNr && !p.relatedTarget) {
            if (!c.current && !nNr(g)) return;
          } else if (!dwh(g)) return;
        }
        const _ = tNr(p.relatedTarget, r.context.triggerElements),
          {
            nativeEvent: b,
            currentTarget: y
          } = p,
          S = typeof i == "function" ? i() : i;
        if (r.select("open") && _ || S === 0 || S === void 0) {
          r.setOpen(!0, fp(qUt, b, y));
          return;
        }
        u.start(S, () => {
          a.current || r.setOpen(!0, fp(qUt, b, y));
        });
      },
      onBlur(p) {
        h();
        const f = p.relatedTarget,
          g = p.nativeEvent,
          _ = Vb(f) && f.hasAttribute(ihi("focus-guard")) && f.getAttribute("data-type") === "outside";
        u.start(0, () => {
          const b = r.select("domReferenceElement"),
            y = qY(e0(b));
          !f && y === b || lg(o.current.floatingContext?.refs.floating.current, y) || lg(b, y) || _ || tNr(f ?? y, r.context.triggerElements) || r.setOpen(!1, fp(qUt, g));
        });
      }
    };
  }, [o, i, r, u]);
  return ejt.useMemo(() => n ? {
    reference: d,
    trigger: d
  } : {}, [n, d]);
}
var XNr,
  Cla = L({
    "useFocus.js"() {
      E(), s_e(), m1n(), H8(), fB(), tC(), kNr(), KHe(), WS(), Iit(), FSt(), fM(), Kb(), XNr = K3r && VHe;
    }
  });
function QNr(t) {
  if (!t.performedPointerEventsMutation) return;
  const e = t.pointerEventsScopeElement;
  e && Ihi.get(e) === t && (t.pointerEventsScopeElement?.style.removeProperty("pointer-events"), t.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), t.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), Ihi.delete(e)), t.performedPointerEventsMutation = !1, t.pointerEventsScopeElement = null, t.pointerEventsReferenceElement = null, t.pointerEventsFloatingElement = null;
}
function xTh(t, e) {
  const {
      scopeElement: n,
      referenceElement: i,
      floatingElement: r
    } = e,
    s = Ihi.get(n);
  s && s !== t && QNr(s), QNr(t), t.performedPointerEventsMutation = !0, t.pointerEventsScopeElement = n, t.pointerEventsReferenceElement = i, t.pointerEventsFloatingElement = r, Ihi.set(n, t), n.style.pointerEvents = "none", i.style.pointerEvents = "auto", r.style.pointerEvents = "auto";
}
function Tla(t) {
  const e = t.context.dataRef.current,
    n = pB(() => e.hoverInteractionState ?? PTh.create()).current;
  return e.hoverInteractionState || (e.hoverInteractionState = n), gNr(e.hoverInteractionState.disposeEffect), e.hoverInteractionState;
}
var ATh,
  RTh,
  Ela,
  PTh,
  Ihi,
  Ila = L({
    "useHoverInteractionSharedState.js"() {
      E(), vNr(), $Y(), fB(), ATh = Object.defineProperty, RTh = (t, e, n) => e in t ? ATh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, Ela = (t, e, n) => RTh(t, typeof e != "symbol" ? e + "" : e, n), PTh = class Uuy {
        constructor() {
          Ela(this, "dispose", () => {
            this.openChangeTimeout.clear(), this.restTimeout.clear();
          }), Ela(this, "disposeEffect", () => this.dispose), this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new GRe(), this.restTimeout = new GRe(), this.handleCloseOptions = void 0;
        }
        static create() {
          return new Uuy();
        }
      }, Ihi = new WeakMap();
    }
  });
import * as MTh from "./react-runtime/react/esm-index-production.js";
function ZNr(t, e = {}) {
  const {
      enabled: n = !0,
      closeDelay: i = 0,
      nodeId: r
    } = e,
    s = "rootStore" in t ? t.rootStore : t,
    o = s.useState("open"),
    a = s.useState("floatingElement"),
    l = s.useState("domReferenceElement"),
    {
      dataRef: c
    } = s.context,
    u = Dit(),
    d = Mit(),
    h = Tla(s),
    p = $6(),
    f = Uc(() => Xwh(c.current.openEvent?.type, h.interactedInside)),
    g = Uc(() => oT1(c.current.openEvent?.type)),
    _ = Uc(() => {
      QNr(h);
    });
  Ru(() => {
    o || (h.pointerType = void 0, h.restTimeoutPending = !1, h.interactedInside = !1, _());
  }, [o, h, _]), MTh.useEffect(() => _, [_]), Ru(() => {
    if (n && o && h.handleCloseOptions?.blockPointerEvents && g() && Vb(l) && a) {
      const b = l,
        y = a,
        S = e0(a),
        k = u?.nodesRef.current.find(A => A.id === d)?.context?.elements.floating;
      k && (k.style.pointerEvents = "");
      const w = h.pointerEventsScopeElement !== y ? h.pointerEventsScopeElement : null,
        T = k !== y ? k : null,
        I = h.handleCloseOptions?.getScope?.() ?? w ?? T ?? b.closest("[data-rootownerid]") ?? S.body;
      return xTh(h, {
        scopeElement: I,
        referenceElement: b,
        floatingElement: y
      }), () => {
        _();
      };
    }
  }, [n, o, l, a, h, g, u, d, _]), MTh.useEffect(() => {
    if (!n) return;
    function b() {
      return !!(u && d && $St(u.nodesRef.current, d).length > 0);
    }
    function y(A) {
      const P = GUt(i, "close", h.pointerType),
        M = () => {
          s.setOpen(!1, fp(C4, A)), u?.events.emit("floating.closed", A);
        };
      P ? h.openChangeTimeout.start(P, M) : (h.openChangeTimeout.clear(), M());
    }
    function S(A) {
      const P = U6(A);
      if (!uwh(P)) {
        h.interactedInside = !1;
        return;
      }
      h.interactedInside = P?.closest("[aria-haspopup]") != null;
    }
    function k() {
      h.openChangeTimeout.clear(), p.clear(), u?.events.off("floating.closed", T), _();
    }
    function w(A) {
      if (b() && u) {
        u.events.on("floating.closed", T);
        return;
      }
      if (tNr(A.relatedTarget, s.context.triggerElements)) return;
      const P = c.current.floatingContext?.nodeId ?? r,
        M = A.relatedTarget;
      if (!(u && P && Vb(M) && $St(u.nodesRef.current, P, !1).some(O => lg(O.context?.elements.floating, M)))) {
        if (h.handler) {
          h.handler(A);
          return;
        }
        _(), g() && !f() && y(A);
      }
    }
    function T(A) {
      !u || !d || b() || p.start(0, () => {
        u.events.off("floating.closed", T), s.setOpen(!1, fp(C4, A)), u.events.emit("floating.closed", A);
      });
    }
    const I = a;
    return JHe(I && Z0(I, "mouseenter", k), I && Z0(I, "mouseleave", w), I && Z0(I, "pointerdown", S, !0), () => {
      u?.events.off("floating.closed", T);
    });
  }, [n, a, s, c, i, r, g, f, _, h, u, d, p]);
}
var JNr = L({
  "useHoverFloatingInteraction.js"() {
    E(), s_e(), m1n(), Kv(), H8(), L1(), fB(), tC(), WS(), whe(), KHe(), rNr(), Ila(), bNr(), Kb(), fM();
  }
});
import * as xhi from "./react-runtime/react/esm-index-production.js";
import * as sE1 from "./react-runtime/react-dom/esm-index-production.js";