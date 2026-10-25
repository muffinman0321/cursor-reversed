function ycf(e, t, n) {
  const {
    lines: i,
    fallback: r
  } = _kl(e.getClientRects());
  if (i.length < 2) return null;
  const s = n?.x,
    o = n?.y,
    a = t[0];
  if (n?.lineIndex != null && i[n.lineIndex]) return ykl(i[n.lineIndex]);
  if (s != null && o != null) {
    const f = bkl(i, s, o);
    if (f !== -1) return ykl(i[f]);
  }
  if (i.length === 2 && i[0].left > i[1].right && s != null && o != null) return r;
  if (a === "t" || a === "b") {
    const f = i[0],
      v = i[i.length - 1],
      b = a === "t" ? f : v;
    return aRi(b.left, f.top, b.right, v.bottom);
  }
  const c = a === "l";
  let l = i[0].left,
    u = i[0].right,
    h = c ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY,
    p = i[0],
    g = i[0];
  for (const f of i) {
    l = Math.min(l, f.left), u = Math.max(u, f.right);
    const v = c ? f.left : f.right;
    c && v < h || !c && v > h ? (h = v, p = f, g = f) : v === h && (g = f);
  }
  return aRi(l, p.top, u, g.bottom);
}
function Scf(e) {
  return "contextElement" in e && e.contextElement ? e.contextElement : R_(e) ? e : void 0;
}
function kcf(e, t) {
  function n(r) {
    Skl(e, r.currentTarget, r.clientX, r.clientY);
  }
  function i(r) {
    t || n(r);
  }
  return {
    onFocus() {
      e.current = void 0;
    },
    onMouseEnter: i,
    onMouseMove: i
  };
}
function Skl(e, t, n, i) {
  const r = bcf(t, n, i);
  return e.current = r, r;
}
function wcf(e) {
  return {
    name: "inline",
    async fn(t) {
      const n = t.elements.reference;
      if (typeof n?.getClientRects != "function") return {};
      const i = Scf(n),
        r = e.current,
        s = r?.element === n || r?.element === i ? r : void 0,
        o = ycf(n, t.placement, s);
      if (!o || typeof t.platform.getElementRects != "function") return {};
      const a = await t.platform.getElementRects({
        reference: {
          contextElement: i,
          getBoundingClientRect() {
            return o;
          }
        },
        floating: t.elements.floating,
        strategy: t.strategy
      });
      return t.rects.reference.x === a.reference.x && t.rects.reference.y === a.reference.y && t.rects.reference.width === a.reference.width && t.rects.reference.height === a.reference.height ? {} : {
        reset: {
          rects: a
        }
      };
    }
  };
}
var aSs = W({
    "inlineRect.js"() {
      I(), Uw();
    }
  }),
  kkl,
  wkl,
  cRi,
  F0n,
  lRi = W({
    "popupHandle.js"() {
      I(), Ey(), J6e(), Zy(), i_(), kkl = Object.defineProperty, wkl = (e, t, n) => t in e ? kkl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, cRi = (e, t, n) => wkl(e, typeof t != "symbol" ? t + "" : t, n), F0n = class {
        constructor(e, t, n = !0) {
          cRi(this, "attachedStores", []), cRi(this, "attachedStoreValue", null), cRi(this, "storeListeners", new Set()), this.fallbackStore = e, this.componentName = t, this.throwOnMissingTrigger = n;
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
          if (this.attachedStores.push(e), this.setActiveStore(e), process.env.NODE_ENV !== "production" && this.attachedStores.length > 1) {
            const t = this;
            (t.overlapWarningFrame ?? (t.overlapWarningFrame = Dse.create())).request(() => {
              this.attachedStores.length > 1 && console.warn("Base UI: A handle is attached to more than one mounted root at the same time. The most recently mounted root takes over and the previous one stops being controlled by the handle. A handle should be used by a single root that stays mounted for the lifetime of the handle.");
            });
          }
          return () => {
            const t = this.attachedStores.lastIndexOf(e);
            t !== -1 && this.attachedStores.splice(t, 1), this.setActiveStore(this.attachedStores[this.attachedStores.length - 1] ?? null);
          };
        }
        setActiveStore(e) {
          this.attachedStoreValue !== e && (this.attachedStoreValue = e, this.storeListeners.forEach(t => {
            t();
          }));
        }
        openByTrigger(e) {
          const t = this.attachedStore;
          if (t === null) {
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open() was called while no root using this handle is mounted. The call was ignored; mount a root with this handle before opening it imperatively.`);
            return;
          }
          let n;
          if (e) {
            for (let i = this.attachedStores.length - 1; i >= 0 && !n; i -= 1) n = this.attachedStores[i].context.triggerElements.getById(e);
            n ?? (n = this.fallbackStore.context.triggerElements.getById(e));
          }
          if (e && !n) {
            if (this.throwOnMissingTrigger) throw new Error(process.env.NODE_ENV !== "production" ? `Base UI: ${this.componentName}Handle.open() was called with the trigger id "${e}", but no matching trigger is registered with this handle. An anchored popup cannot open without a trigger to anchor to. Pass the id of a mounted ${this.componentName}.Trigger that has this handle set on its "handle" prop.` : G_(99, this.componentName, e, this.componentName));
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.open: No trigger found with id "${e}". The popup will open, but the trigger will not be associated with it.`);
          }
          t.setOpen(!0, ih(e4e, void 0, n));
        }
        closePopup() {
          const e = this.attachedStore;
          if (e === null) {
            process.env.NODE_ENV !== "production" && console.warn(`Base UI: ${this.componentName}Handle.close() was called while no root using this handle is mounted. The call was ignored.`);
            return;
          }
          e.setOpen(!1, ih(e4e));
        }
      };
    }
  }),
  Ckl,
  Tkl,
  uRi,
  Ekl,
  dRi,
  cSs = W({
    "FloatingRootStore.js"() {
      I(), RSl(), Q6e(), eX(), Ckl = Object.defineProperty, Tkl = (e, t, n) => t in e ? Ckl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, uRi = (e, t, n) => Tkl(e, typeof t != "symbol" ? t + "" : t, n), Ekl = {
        open: e => e.open,
        transitionStatus: e => e.transitionStatus,
        domReferenceElement: e => e.domReferenceElement,
        referenceElement: e => e.positionReference ?? e.referenceElement,
        floatingElement: e => e.floatingElement,
        floatingId: e => e.floatingId
      }, dRi = class extends kDe {
        constructor(e) {
          const {
            syncOnly: t,
            nested: n,
            onOpenChange: i,
            triggerElements: r,
            ...s
          } = e;
          super({
            ...s,
            positionReference: s.referenceElement,
            domReferenceElement: s.referenceElement
          }, {
            onOpenChange: i,
            dataRef: {
              current: {}
            },
            events: ASl(),
            nested: n,
            triggerElements: r
          }, Ekl), uRi(this, "syncOpenEvent", (o, a) => {
            (!o || !this.state.open || a != null && taf(a)) && (this.context.dataRef.current.openEvent = o ? a : void 0);
          }), uRi(this, "dispatchOpenChange", (o, a) => {
            this.syncOpenEvent(o, a.event);
            const c = {
              open: o,
              reason: a.reason,
              nativeEvent: a.event,
              nested: this.context.nested,
              triggerElement: a.trigger
            };
            this.context.events.emit("openchange", c);
          }), uRi(this, "setOpen", (o, a) => {
            if (this.syncOnly) {
              this.context.onOpenChange?.(o, a);
              return;
            }
            this.dispatchOpenChange(o, a), this.context.onOpenChange?.(o, a);
          }), this.syncOnly = t;
        }
      };
    }
  });
import * as Ccf from "./react-runtime/react/esm-index-production.js";
function Ikl(e) {
  const {
      popupStore: t,
      treatPopupAsFloatingElement: n = !1,
      floatingRootContext: i,
      floatingId: r,
      nested: s,
      onOpenChange: o
    } = e,
    a = t.useState("open"),
    c = t.useState("activeTriggerElement"),
    l = t.useState(n ? "popupElement" : "positionerElement"),
    u = t.context.triggerElements,
    h = o,
    p = Ccf.useRef(null);
  i === void 0 && p.current === null && (p.current = new dRi({
    open: a,
    transitionStatus: void 0,
    referenceElement: c,
    floatingElement: l,
    triggerElements: u,
    onOpenChange: h,
    floatingId: r,
    syncOnly: !0,
    nested: s
  }));
  const g = i ?? p.current;
  return t.useSyncedValue("floatingId", r), Bl(() => {
    const f = {
      open: a,
      floatingId: r,
      referenceElement: c,
      floatingElement: l
    };
    R_(c) && (f.domReferenceElement = c), g.state.positionReference === g.state.referenceElement && (f.positionReference = c), g.update(f);
  }, [a, r, c, l, g]), g.context.onOpenChange = h, g.context.nested = s, g;
}
var xkl = W({
  "useSyncedFloatingRootContext.js"() {
    I(), of(), Uw(), cSs();
  }
});
import * as Akl from "./react-runtime/react/esm-index-production.js";
function o_e(e, t = !1, n = !1, i = !1) {
  const [r, s] = Akl.useState(e && t ? "idle" : void 0),
    [o, a] = Akl.useState(e && !i);
  return e && !o && (a(!0), s("starting")), !e && o && r !== "ending" && !n && s("ending"), !e && !o && r === "ending" && s(void 0), Bl(() => {
    if (!e && o && r !== "ending" && n) {
      const c = Dse.request(() => {
        s("ending");
      });
      return () => {
        Dse.cancel(c);
      };
    }
  }, [e, o, r, n]), Bl(() => {
    if (!e || t) return;
    const c = Dse.request(() => {
      s(void 0);
    });
    return () => {
      Dse.cancel(c);
    };
  }, [t, e]), Bl(() => {
    if (!e || !t) return;
    e && o && r !== "idle" && s("starting");
    const c = Dse.request(() => {
      s("idle");
    });
    return () => {
      Dse.cancel(c);
    };
  }, [t, e, o, r]), {
    mounted: o,
    setMounted: a,
    transitionStatus: r
  };
}
var a_e = W({
  "useTransitionStatus.js"() {
    I(), of(), J6e();
  }
});
import * as Rkl from "./react-runtime/react-dom/esm-index-production.js";
function Tcf(e) {
  if (!U0n) {
    const t = [];
    U0n = t, queueMicrotask(() => {
      U0n = null, Rkl.flushSync(() => {
        for (const n of t) n();
      });
    });
  }
  U0n.push(e);
}
function B0n(e, t = !1, n = !1) {
  const i = i4t();
  return Dl((r, s = null) => {
    i.cancel();
    const o = i4e(e);
    if (o == null) return;
    const a = o,
      c = () => {
        if (!n) {
          Rkl.flushSync(r);
          return;
        }
        Tcf(() => {
          s?.aborted || r();
        });
      };
    if (typeof a.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      r();
      return;
    }
    function l() {
      Promise.all(a.getAnimations().map(u => u.finished)).then(() => {
        s?.aborted || c();
      }, () => {
        if (s?.aborted) return;
        if (a.getAnimations().some(h => h.pending || h.playState !== "finished")) {
          l();
          return;
        }
        c();
      });
    }
    if (t) {
      const u = gAi;
      if (!a.hasAttribute(u)) {
        i.request(l);
        return;
      }
      const h = new MutationObserver(() => {
        a.hasAttribute(u) || (h.disconnect(), l());
      });
      h.observe(a, {
        attributes: !0,
        attributeFilter: [u]
      }), s?.addEventListener("abort", () => h.disconnect(), {
        once: !0
      });
      return;
    }
    i.request(l);
  });
}
var U0n,
  $0n = W({
    "useAnimationsFinished.js"() {
      I(), J6e(), ay(), LSl(), lys(), U0n = null;
    }
  });
import * as Ecf from "./react-runtime/react/esm-index-production.js";
function hG(e) {
  const {
      enabled: t = !0,
      open: n,
      ref: i,
      batch: r = !1,
      onComplete: s
    } = e,
    o = Dl(s),
    a = B0n(i, n, r);
  Ecf.useEffect(() => {
    if (!t) return;
    const c = new AbortController();
    return a(o, c.signal), () => {
      c.abort();
    };
  }, [t, n, o, a]);
}
var pG = W({
  "useOpenChangeComplete.js"() {
    I(), ay(), $0n();
  }
});
import * as Mkl from "./react-runtime/react/esm-index-production.js";
import * as Icf from "./react-runtime/react-dom/esm-index-production.js";
function Dkl(e) {
  return t => t === "touch" ? e.current : !0;
}
function hRi(e, t = !1) {
  const n = vZe(),
    i = t4e() != null,
    r = oF(() => e(n, i)).current;
  return Ikl({
    popupStore: r,
    treatPopupAsFloatingElement: t,
    floatingRootContext: r.state.floatingRootContext,
    floatingId: n,
    nested: i,
    onOpenChange: r.setOpen
  }), r;
}
function H0n({
  handle: e,
  store: t
}) {
  return Bl(() => e.attachStore(t), [e, t]), null;
}
function Pkl(e) {
  const t = e.context.triggerElements.size;
  e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function Lkl(e, t) {
  const n = Mkl.useRef(null);
  return Dl(i => {
    const r = n.current;
    if (r !== null) {
      if (r.element === i && r.store === t && r.id === e) return;
      n.current = null;
      const s = r.store;
      s.context.triggerElements.getById(r.id) === r.element && (s.context.triggerElements.delete(r.id), Pkl(s));
    }
    i !== null && e !== void 0 && (n.current = {
      store: t,
      id: e,
      element: i
    }, t.context.triggerElements.add(e, i), Pkl(t));
  });
}
function pRi(e, t, n, i = !1) {
  let r = e.preventUnmountingOnClose;
  t ? r = !1 : i && (r = !0);
  const s = n?.id ?? null;
  let o = e.activeTriggerId,
    a = e.activeTriggerElement;
  return (s || t) && (o = s, a = n ?? null), {
    open: t,
    preventUnmountingOnClose: r,
    activeTriggerId: o,
    activeTriggerElement: a
  };
}
function lSs(e) {
  let t = !1;
  return e.preventUnmountOnClose = () => {
    t = !0;
  }, () => t;
}
function Nkl(e, t, n, i = {}) {
  const r = n.reason,
    s = r === w2,
    o = t && r === x_t,
    a = !t && (r === r_e || r === RZe),
    c = lSs(n);
  if (e.context.onOpenChange?.(t, n), n.isCanceled) return;
  i.onBeforeDispatch?.(), e.state.floatingRootContext.dispatchOpenChange(t, n);
  const l = () => {
    const u = pRi(e.state, t, n.trigger, c()),
      h = {
        ...i.extraState,
        ...u
      };
    o ? h.instantType = "focus" : a ? h.instantType = "dismiss" : s && (h.instantType = void 0), e.update(h);
  };
  s ? Icf.flushSync(l) : l();
}
function W0n(e, t, n, i) {
  const r = n.useState("isMountedByTrigger", e),
    s = Lkl(e, n),
    o = Dl(c => {
      const l = n.select("open"),
        u = n.select("activeTriggerId");
      if (u === e) {
        const h = {
          activeTriggerElement: c,
          ...(l ? i : null)
        };
        n.update(h);
        return;
      }
      if (u == null && l) {
        const h = {
          activeTriggerId: e ?? null,
          activeTriggerElement: c,
          ...i
        };
        n.update(h);
      }
    }),
    a = Dl(c => {
      s(c), c && o(c);
    });
  return Bl(() => (a(t.current), () => a(null)), [a, t, n, e]), Bl(() => {
    if (r) {
      const c = {
        activeTriggerElement: t.current,
        ...i
      };
      n.update(c);
    }
  }, [r, n, t, ...Object.values(i)]), {
    registerTrigger: a,
    isMountedByThisTrigger: r
  };
}
function G0n(e, t = {}) {
  const {
      closeOnActiveTriggerUnmount: n = !1
    } = t,
    i = Mkl.useRef(null),
    r = e.useState("open"),
    s = e.useState("triggerCount"),
    o = e.useState("activeTriggerId"),
    a = e.useState("activeTriggerElement");
  Bl(() => {
    if (!r) {
      i.current = null, e.state.triggerCount !== 0 && e.set("triggerCount", 0);
      return;
    }
    const c = e.context.triggerElements.size,
      l = {};
    e.state.triggerCount !== c && (l.triggerCount = c);
    const u = e.select("activeTriggerId");
    let h = null;
    if (u) {
      const p = e.context.triggerElements.getById(u);
      if (p) i.current = u, p !== e.state.activeTriggerElement && (l.activeTriggerElement = p);else {
        for (const [g, f] of e.context.triggerElements.entries()) if (f === e.state.activeTriggerElement) {
          l.activeTriggerId = g, l.activeTriggerElement = f, i.current = g;
          break;
        }
        l.activeTriggerId === void 0 && (i.current === u ? h = u : i.current = null);
      }
    } else i.current = null;
    if (!h && !u && c === 1) {
      const p = e.context.triggerElements.entries().next();
      if (!p.done) {
        const [g, f] = p.value;
        l.activeTriggerId = g, l.activeTriggerElement = f, i.current = g;
      }
    }
    (l.triggerCount !== void 0 || l.activeTriggerId !== void 0 || l.activeTriggerElement !== void 0) && e.update(l), h && n && queueMicrotask(() => {
      if (e.select("open") && e.select("activeTriggerId") === h && !e.context.triggerElements.getById(h)) {
        const p = ih(nL);
        e.setOpen(!1, p), p.isCanceled || e.update({
          activeTriggerId: null,
          activeTriggerElement: null
        });
      }
    });
  }, [r, e, s, o, a, n]);
}
function j0n(e, t, n, i) {
  const {
      mounted: r,
      setMounted: s,
      transitionStatus: o
    } = o_e(e, !1, !1, i),
    a = t.useState("preventUnmountingOnClose"),
    c = e ? !1 : a;
  t.useSyncedValues({
    mounted: r,
    transitionStatus: o,
    preventUnmountingOnClose: c
  });
  const l = Dl(() => {
    s(!1), t.update({
      activeTriggerId: null,
      activeTriggerElement: null,
      mounted: !1,
      preventUnmountingOnClose: !1
    }), n?.(), t.context.onOpenChangeComplete?.(!1);
  });
  return hG({
    enabled: r && !e && !c,
    open: e,
    ref: t.context.popupRef,
    onComplete() {
      e || l();
    }
  }), {
    forceUnmount: l,
    transitionStatus: o
  };
}
function V0n(e, t) {
  e.useSyncedValues(t), Bl(() => () => {
    e.update({
      activeTriggerProps: BE,
      inactiveTriggerProps: BE,
      popupProps: BE
    });
  }, [e]);
}
function Okl(e, t) {
  Bl(() => {
    !t && e.state.openMethod !== null && e.set("openMethod", null);
  }, [t, e]), Bl(() => () => {
    e.state.openMethod !== null && e.set("openMethod", null);
  }, [e]);
}
var DZe,
  W5 = W({
    "popupStoreUtils.js"() {
      I(), e0(), b_t(), ay(), of(), R$(), mAi(), Oee(), xkl(), a_e(), pG(), Zy(), i_(), DZe = {
        tabIndex: -1,
        [hAi]: ""
      };
    }
  });
function xcf(e) {
  q0n ?? (q0n = new WeakMap());
  let t = q0n.get(e);
  return t || (t = new WeakMap(), q0n.set(e, t)), t;
}
var q0n,
  L0e,
  d4t = W({
    "popupTriggerMap.js"() {
      I(), L0e = class {
        constructor() {
          this.idMap = new Map();
        }
        add(e, t) {
          if (process.env.NODE_ENV !== "production") {
            const n = xcf(this),
              i = n.get(t);
            if (i !== void 0 && i !== e) throw new Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
            const r = this.idMap.get(e);
            r !== void 0 && r !== t && n.delete(r), n.set(t, e);
          }
          this.idMap.set(e, t);
        }
        delete(e) {
          if (process.env.NODE_ENV !== "production") {
            const t = this.idMap.get(e);
            t !== void 0 && q0n?.get(this)?.delete(t);
          }
          this.idMap.delete(e);
        }
        hasElement(e) {
          for (const t of this.idMap.values()) if (t === e) return !0;
          return !1;
        }
        hasMatchingElement(e) {
          for (const t of this.idMap.values()) if (e(t)) return !0;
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
    }
  });
function z0n(e, t, n = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new dRi({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: e,
      floatingId: t,
      syncOnly: !0,
      nested: n,
      onOpenChange: void 0
    }),
    floatingId: t,
    triggerCount: 0,
    preventUnmountingOnClose: !1,
    payload: void 0,
    activeTriggerId: null,
    activeTriggerElement: null,
    triggerIdProp: void 0,
    popupElement: null,
    positionerElement: null,
    activeTriggerProps: BE,
    inactiveTriggerProps: BE,
    popupProps: BE
  };
}
function Fkl(e, t) {
  return t !== void 0 && mRi(e) && h4t(e) === t;
}
function Acf(e, t) {
  return Fkl(e, t) ? !0 : t !== void 0 && mRi(e) && h4t(e) == null && e.triggerCount === 1;
}
var h4t,
  mRi,
  uSs,
  p4t,
  K0n = W({
    "store.js"() {
      I(), e0(), cSs(), h4t = e => e.triggerIdProp ?? e.activeTriggerId, mRi = e => e.openProp ?? e.open, uSs = e => (e.popupElement?.id ?? e.floatingId) || void 0, p4t = {
        open: mRi,
        mounted: e => e.mounted,
        transitionStatus: e => e.transitionStatus,
        floatingRootContext: e => e.floatingRootContext,
        triggerCount: e => e.triggerCount,
        preventUnmountingOnClose: e => e.preventUnmountingOnClose,
        payload: e => e.payload,
        activeTriggerId: h4t,
        activeTriggerElement: e => e.mounted ? e.activeTriggerElement : null,
        popupId: uSs,
        isTriggerActive: (e, t) => t !== void 0 && h4t(e) === t,
        isOpenedByTrigger: (e, t) => Fkl(e, t),
        isMountedByTrigger: (e, t) => t !== void 0 && h4t(e) === t && e.mounted,
        triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
        triggerPopupId: (e, t) => Acf(e, t) ? uSs(e) : void 0,
        popupProps: e => e.popupProps,
        popupElement: e => e.popupElement,
        positionerElement: e => e.positionerElement
      };
    }
  });
import * as Bkl from "./react-runtime/react/esm-index-production.js";
function Y0n(e) {
  const t = Bkl.useCallback(i => e === void 0 ? Bw : e.subscribeStore(i), [e]),
    n = Bkl.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
  return h_t.useSyncExternalStore(t, n, () => e?.serverStore);
}
var X0n = W({
  "usePopupHandleStore.js"() {
    I(), Jxi(), e0();
  }
});
function Ukl(e) {
  const {
      open: t = !1,
      onOpenChange: n,
      elements: i = {}
    } = e,
    r = vZe(),
    s = t4e() != null;
  if (process.env.NODE_ENV !== "production") {
    const a = i.reference;
    a && !R_(a) && console.error("Cannot pass a virtual element to the `elements.reference` option,", "as it must be a real DOM element. Use `context.setPositionReference()`", "instead.");
  }
  const o = oF(() => new dRi({
    open: t,
    transitionStatus: void 0,
    onOpenChange: n,
    referenceElement: i.reference ?? null,
    floatingElement: i.floating ?? null,
    triggerElements: new L0e(),
    floatingId: r,
    syncOnly: !1,
    nested: s
  })).current;
  return Bl(() => {
    const a = {
      open: t,
      floatingId: r
    };
    i.reference !== void 0 && (a.referenceElement = i.reference, a.domReferenceElement = R_(i.reference) ? i.reference : null), i.floating !== void 0 && (a.floatingElement = i.floating), o.update(a);
  }, [t, r, i.reference, i.floating, o]), o.context.onOpenChange = n, o.context.nested = s, o;
}
var $kl = W({
  "useFloatingRootContext.js"() {
    I(), Uw(), b_t(), of(), R$(), Oee(), cSs(), d4t();
  }
});
import * as c_e from "./react-runtime/react/esm-index-production.js";
function Rcf(e) {
  return Mcf(e, e.rootContext);
}
function Mcf(e, t) {
  const {
      nodeId: n,
      externalTree: i
    } = e,
    r = t.useState("referenceElement"),
    s = t.useState("floatingElement"),
    o = t.useState("domReferenceElement"),
    a = t.useState("open"),
    c = t.useState("floatingId"),
    [l, u] = c_e.useState(null),
    [h, p] = c_e.useState(void 0),
    [g, f] = c_e.useState(void 0),
    v = c_e.useRef(null),
    b = n4e(i),
    y = c_e.useMemo(() => ({
      reference: r,
      floating: s,
      domReference: o
    }), [r, s, o]),
    w = mkl({
      ...e,
      elements: {
        ...y,
        ...(l && {
          reference: l
        })
      }
    }),
    E = R_(h) ? h : null,
    x = g === void 0 ? t.state.floatingElement : g;
  t.useSyncedValue("referenceElement", h ?? null), t.useSyncedValue("domReferenceElement", h === void 0 ? o : E), t.useSyncedValue("floatingElement", x);
  const A = c_e.useCallback(H => {
      const B = R_(H) ? {
        getBoundingClientRect: () => H.getBoundingClientRect(),
        getClientRects: () => H.getClientRects(),
        contextElement: H
      } : H;
      u(B), w.refs.setReference(B);
    }, [w.refs]),
    M = c_e.useCallback(H => {
      (R_(H) || H === null) && (v.current = H, p(H)), (R_(w.refs.reference.current) || w.refs.reference.current === null || H !== null && !R_(H)) && w.refs.setReference(H);
    }, [w.refs, p]),
    D = c_e.useCallback(H => {
      f(H), w.refs.setFloating(H);
    }, [w.refs]),
    L = c_e.useMemo(() => ({
      ...w.refs,
      setReference: M,
      setFloating: D,
      setPositionReference: A,
      domReference: v
    }), [w.refs, M, D, A]),
    O = c_e.useMemo(() => ({
      ...w.elements,
      domReference: o
    }), [w.elements, o]),
    F = c_e.useMemo(() => ({
      ...w,
      dataRef: t.context.dataRef,
      open: a,
      onOpenChange: t.setOpen,
      events: t.context.events,
      floatingId: c,
      refs: L,
      elements: O,
      nodeId: n,
      rootStore: t
    }), [w, L, O, n, t, a, c]);
  return Bl(() => {
    o && (v.current = o);
  }, [o]), Bl(() => {
    t.context.dataRef.current.floatingContext = F;
    const H = b?.nodesRef.current.find(B => B.id === n);
    H && (H.context = F);
  }), c_e.useMemo(() => ({
    ...w,
    context: F,
    refs: L,
    elements: O,
    rootStore: t
  }), [w, L, O, F, t]);
}
var Dcf = W({
  "useFloating.js"() {
    I(), of(), O0n(), Uw(), Oee();
  }
});
import * as B_t from "./react-runtime/react/esm-index-production.js";
function dSs(e, t = {}) {
  const {
      enabled: n = !0,
      delay: i
    } = t,
    r = "rootStore" in e ? e.rootStore : e,
    {
      events: s,
      dataRef: o
    } = r.context,
    a = B_t.useRef(!1),
    c = B_t.useRef(null),
    l = B_t.useRef(!0),
    u = tL();
  B_t.useEffect(() => {
    const p = r.select("domReferenceElement");
    if (!n) return;
    const g = kA(p);
    function f() {
      const y = r.select("domReferenceElement");
      !r.select("open") && Uk(y) && y === eq($k(y)) && (a.current = !0, c.current = y);
    }
    function v() {
      l.current = !0;
    }
    function b() {
      l.current = !1;
    }
    return wDe(VS(g, "blur", f), gRi && VS(g, "keydown", v, !0), gRi && VS(g, "pointerdown", b, !0));
  }, [r, n]), B_t.useEffect(() => {
    if (!n) return;
    function p(g) {
      if (g.reason === r_e || g.reason === RZe) {
        const f = r.select("domReferenceElement");
        R_(f) && (c.current = f, a.current = !0);
      }
    }
    return s.on("openchange", p), () => {
      s.off("openchange", p);
    };
  }, [s, n, r]);
  const h = B_t.useMemo(() => {
    function p() {
      a.current = !1, c.current = null;
    }
    return {
      onMouseLeave() {
        p();
      },
      onFocus(g) {
        const f = g.currentTarget;
        if (a.current) {
          if (c.current === f) return;
          p();
        }
        const v = cF(g.nativeEvent);
        if (R_(v)) {
          if (gRi && !g.relatedTarget) {
            if (!l.current && !_Ai(v)) return;
          } else if (!Jof(v)) return;
        }
        const b = vAi(g.relatedTarget, r.context.triggerElements),
          {
            nativeEvent: y,
            currentTarget: w
          } = g,
          E = typeof i == "function" ? i() : i;
        if (r.select("open") && b || E === 0 || E === void 0) {
          r.setOpen(!0, ih(x_t, y, w));
          return;
        }
        u.start(E, () => {
          a.current || r.setOpen(!0, ih(x_t, y, w));
        });
      },
      onBlur(g) {
        p();
        const f = g.relatedTarget,
          v = g.nativeEvent,
          b = R_(f) && f.hasAttribute(x0n("focus-guard")) && f.getAttribute("data-type") === "outside";
        u.start(0, () => {
          const y = r.select("domReferenceElement"),
            w = eq($k(y));
          !f && w === y || Gm(o.current.floatingContext?.refs.floating.current, w) || Gm(y, w) || b || vAi(f ?? w, r.context.triggerElements) || r.setOpen(!1, ih(x_t, v));
        });
      }
    };
  }, [o, i, r, u]);
  return B_t.useMemo(() => n ? {
    reference: h,
    trigger: h
  } : {}, [n, h]);
}
var gRi,
  hSs = W({
    "useFocus.js"() {
      I(), ede(), n4t(), O6(), lF(), Uw(), BAi(), kZe(), Zy(), X6e(), _Ze(), fN(), i_(), gRi = uAi && _De;
    }
  });
function fRi(e) {
  if (!e.performedPointerEventsMutation) return;
  const t = e.pointerEventsScopeElement;
  t && Z0n.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), Z0n.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function Hkl(e, t) {
  const {
      scopeElement: n,
      referenceElement: i,
      floatingElement: r
    } = t,
    s = Z0n.get(n);
  s && s !== e && fRi(s), fRi(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = i, e.pointerEventsFloatingElement = r, Z0n.set(n, e), n.style.pointerEvents = "none", i.style.pointerEvents = "auto", r.style.pointerEvents = "auto";
}
function pSs(e) {
  const t = e.context.dataRef.current,
    n = oF(() => t.hoverInteractionState ?? jkl.create()).current;
  return t.hoverInteractionState || (t.hoverInteractionState = n), DAi(t.hoverInteractionState.disposeEffect), t.hoverInteractionState;
}
var Wkl,
  Gkl,
  mSs,
  jkl,
  Z0n,
  gSs = W({
    "useHoverInteractionSharedState.js"() {
      I(), PAi(), R$(), lF(), Wkl = Object.defineProperty, Gkl = (e, t, n) => t in e ? Wkl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, mSs = (e, t, n) => Gkl(e, typeof t != "symbol" ? t + "" : t, n), jkl = class mXm {
        constructor() {
          mSs(this, "dispose", () => {
            this.openChangeTimeout.clear(), this.restTimeout.clear();
          }), mSs(this, "disposeEffect", () => this.dispose), this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new i_e(), this.restTimeout = new i_e(), this.handleCloseOptions = void 0;
        }
        static create() {
          return new mXm();
        }
      }, Z0n = new WeakMap();
    }
  });
import * as Vkl from "./react-runtime/react/esm-index-production.js";
function vRi(e, t = {}) {
  const {
      enabled: n = !0,
      closeDelay: i = 0,
      nodeId: r
    } = t,
    s = "rootStore" in e ? e.rootStore : e,
    o = s.useState("open"),
    a = s.useState("floatingElement"),
    c = s.useState("domReferenceElement"),
    {
      dataRef: l
    } = s.context,
    u = n4e(),
    h = t4e(),
    p = pSs(s),
    g = tL(),
    f = Dl(() => lSl(l.current.openEvent?.type, p.interactedInside)),
    v = Dl(() => Laf(l.current.openEvent?.type)),
    b = Dl(() => {
      fRi(p);
    });
  Bl(() => {
    o || (p.pointerType = void 0, p.restTimeoutPending = !1, p.interactedInside = !1, b());
  }, [o, p, b]), Vkl.useEffect(() => b, [b]), Bl(() => {
    if (n && o && p.handleCloseOptions?.blockPointerEvents && v() && R_(c) && a) {
      const y = c,
        w = a,
        E = $k(a),
        x = u?.nodesRef.current.find(L => L.id === h)?.context?.elements.floating;
      x && (x.style.pointerEvents = "");
      const A = p.pointerEventsScopeElement !== w ? p.pointerEventsScopeElement : null,
        M = x !== w ? x : null,
        D = p.handleCloseOptions?.getScope?.() ?? A ?? M ?? y.closest("[data-rootownerid]") ?? E.body;
      return Hkl(p, {
        scopeElement: D,
        referenceElement: y,
        floatingElement: w
      }), () => {
        b();
      };
    }
  }, [n, o, c, a, p, v, u, h, b]), Vkl.useEffect(() => {
    if (!n) return;
    function y() {
      return !!(u && h && wZe(u.nodesRef.current, h).length > 0);
    }
    function w(L) {
      const O = I_t(i, "close", p.pointerType),
        F = () => {
          s.setOpen(!1, ih(w2, L)), u?.events.emit("floating.closed", L);
        };
      O ? p.openChangeTimeout.start(O, F) : (p.openChangeTimeout.clear(), F());
    }
    function E(L) {
      const O = cF(L);
      if (!Qof(O)) {
        p.interactedInside = !1;
        return;
      }
      p.interactedInside = O?.closest("[aria-haspopup]") != null;
    }
    function x() {
      p.openChangeTimeout.clear(), g.clear(), u?.events.off("floating.closed", M), b();
    }
    function A(L) {
      if (y() && u) {
        u.events.on("floating.closed", M);
        return;
      }
      if (vAi(L.relatedTarget, s.context.triggerElements)) return;
      const O = l.current.floatingContext?.nodeId ?? r,
        F = L.relatedTarget;
      if (!(u && O && R_(F) && wZe(u.nodesRef.current, O, !1).some(B => Gm(B.context?.elements.floating, F)))) {
        if (p.handler) {
          p.handler(L);
          return;
        }
        b(), v() && !f() && w(L);
      }
    }
    function M(L) {
      !u || !h || y() || g.start(0, () => {
        u.events.off("floating.closed", M), s.setOpen(!1, ih(w2, L)), u.events.emit("floating.closed", L);
      });
    }
    const D = a;
    return wDe(D && VS(D, "mouseenter", x), D && VS(D, "mouseleave", A), D && VS(D, "pointerdown", E, !0), () => {
      u?.events.off("floating.closed", M);
    });
  }, [n, a, s, l, i, r, v, f, b, p, u, h, g]);
}
var _Ri = W({
  "useHoverFloatingInteraction.js"() {
    I(), ede(), n4t(), of(), O6(), ay(), lF(), Uw(), Zy(), Oee(), kZe(), yAi(), gSs(), NAi(), i_(), fN();
  }
});
import * as Q0n from "./react-runtime/react/esm-index-production.js";
import * as Pcf from "./react-runtime/react-dom/esm-index-production.js";