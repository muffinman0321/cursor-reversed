function kTv({
  mirror: t,
  stylesheetManager: e
}, n) {
  let i = null;
  n.nodeName === "#document" ? i = t.getId(n) : i = t.getId(n.host);
  const r = n.nodeName === "#document" ? n.defaultView?.Document : n.ownerDocument?.defaultView?.ShadowRoot,
    s = r?.prototype ? Object.getOwnPropertyDescriptor(r?.prototype, "adoptedStyleSheets") : void 0;
  return i === null || i === -1 || !r || !s ? () => {} : (Object.defineProperty(n, "adoptedStyleSheets", {
    configurable: s.configurable,
    enumerable: s.enumerable,
    get() {
      return s.get?.call(this);
    },
    set(o) {
      const a = s.set?.call(this, o);
      if (i !== null && i !== -1) try {
        e.adoptStyleSheets(o, i);
      } catch {}
      return a;
    }
  }), NR(() => {
    Object.defineProperty(n, "adoptedStyleSheets", {
      configurable: s.configurable,
      enumerable: s.enumerable,
      get: s.get,
      set: s.set
    });
  }));
}
function DRw({
  styleDeclarationCb: t,
  mirror: e,
  ignoreCSSAttributes: n,
  stylesheetManager: i
}, {
  win: r
}) {
  const s = r.CSSStyleDeclaration.prototype.setProperty;
  r.CSSStyleDeclaration.prototype.setProperty = new Proxy(s, {
    apply: NR((a, l, c) => {
      const [u, d, h] = c;
      if (n.has(u)) return s.apply(l, [u, d, h]);
      const {
        id: p,
        styleId: f
      } = ORt(l.parentRule?.parentStyleSheet, e, i.styleMirror);
      return (p && p !== -1 || f && f !== -1) && t({
        id: p,
        styleId: f,
        set: {
          property: u,
          value: d,
          priority: h
        },
        index: rPs(l.parentRule)
      }), a.apply(l, c);
    })
  });
  const o = r.CSSStyleDeclaration.prototype.removeProperty;
  return r.CSSStyleDeclaration.prototype.removeProperty = new Proxy(o, {
    apply: NR((a, l, c) => {
      const [u] = c;
      if (n.has(u)) return o.apply(l, [u]);
      const {
        id: d,
        styleId: h
      } = ORt(l.parentRule?.parentStyleSheet, e, i.styleMirror);
      return (d && d !== -1 || h && h !== -1) && t({
        id: d,
        styleId: h,
        remove: {
          property: u
        },
        index: rPs(l.parentRule)
      }), a.apply(l, c);
    })
  }), NR(() => {
    r.CSSStyleDeclaration.prototype.setProperty = s, r.CSSStyleDeclaration.prototype.removeProperty = o;
  });
}
function NRw({
  mediaInteractionCb: t,
  blockClass: e,
  blockSelector: n,
  unblockSelector: i,
  mirror: r,
  sampling: s,
  doc: o
}) {
  const a = NR(c => h4i(NR(u => {
      const d = p4i(u);
      if (!d || sEe(d, e, n, i, !0)) return;
      const {
        currentTime: h,
        volume: p,
        muted: f,
        playbackRate: g
      } = d;
      t({
        type: c,
        id: r.getId(d),
        currentTime: h,
        volume: p,
        muted: f,
        playbackRate: g
      });
    }), s.media || 500)),
    l = [Nme("play", a(qJt.Play), o), Nme("pause", a(qJt.Pause), o), Nme("seeked", a(qJt.Seeked), o), Nme("volumechange", a(qJt.VolumeChange), o), Nme("ratechange", a(qJt.RateChange), o)];
  return NR(() => {
    l.forEach(c => c());
  });
}
function LRw({
  fontCb: t,
  doc: e
}) {
  const n = e.defaultView;
  if (!n) return () => {};
  const i = [],
    r = new WeakMap(),
    s = n.FontFace;
  n.FontFace = function (l, c, u) {
    const d = new s(l, c, u);
    return r.set(d, {
      family: l,
      buffer: typeof c != "string",
      descriptors: u,
      fontSource: typeof c == "string" ? c : JSON.stringify(Array.from(new Uint8Array(c)))
    }), d;
  };
  const o = MJl(e.fonts, "add", function (a) {
    return function (l) {
      return iPs(NR(() => {
        const c = r.get(l);
        c && (t(c), r.delete(l));
      }), 0), a.apply(this, [l]);
    };
  });
  return i.push(() => {
    n.FontFace = s;
  }), i.push(o), NR(() => {
    i.forEach(a => a());
  });
}
function ORw(t) {
  const {
    doc: e,
    mirror: n,
    blockClass: i,
    blockSelector: r,
    unblockSelector: s,
    selectionCb: o
  } = t;
  let a = !0;
  const l = NR(() => {
    const c = e.getSelection();
    if (!c || a && c?.isCollapsed) return;
    a = c.isCollapsed || !1;
    const u = [],
      d = c.rangeCount || 0;
    for (let h = 0; h < d; h++) {
      const p = c.getRangeAt(h),
        {
          startContainer: f,
          startOffset: g,
          endContainer: _,
          endOffset: b
        } = p;
      sEe(f, i, r, s, !0) || sEe(_, i, r, s, !0) || u.push({
        start: n.getId(f),
        startOffset: g,
        end: n.getId(_),
        endOffset: b
      });
    }
    o({
      ranges: u
    });
  });
  return l(), Nme("selectionchange", l);
}
function FRw({
  doc: t,
  customElementCb: e
}) {
  const n = t.defaultView;
  return !n || !n.customElements ? () => {} : MJl(n.customElements, "define", function (r) {
    return function (s, o, a) {
      try {
        e({
          define: {
            name: s
          }
        });
      } catch {}
      return r.apply(this, [s, o, a]);
    };
  });
}
function BRw(t, e = {}) {
  const n = t.doc.defaultView;
  if (!n) return () => {};
  let i;
  t.recordDOM && (i = yTv(t, t.doc));
  const r = xRw(t),
    s = ARw(t),
    o = STv(t),
    a = RRw(t, {
      win: n
    }),
    l = PRw(t),
    c = NRw(t);
  let u = () => {},
    d = () => {},
    h = () => {},
    p = () => {};
  t.recordDOM && (u = MRw(t, {
    win: n
  }), d = kTv(t, t.doc), h = DRw(t, {
    win: n
  }), t.collectFonts && (p = LRw(t)));
  const f = ORw(t),
    g = FRw(t),
    _ = [];
  for (const b of t.plugins) _.push(b.observer(b.callback, n, b.options));
  return NR(() => {
    BRt.forEach(b => b.reset()), BRt.length = 0, i?.disconnect(), r(), s(), o(), a(), l(), c(), u(), d(), h(), p(), f(), g(), _.forEach(b => b());
  });
}
function sPs(t) {
  return typeof window[t] < "u";
}
function oPs(t) {
  return !!(typeof window[t] < "u" && window[t].prototype && "insertRule" in window[t].prototype && "deleteRule" in window[t].prototype);
}
function tdt(t = {}) {
  const {
    emit: e,
    checkoutEveryNms: n,
    checkoutEveryNth: i,
    blockClass: r = "rr-block",
    blockSelector: s = null,
    unblockSelector: o = null,
    ignoreClass: a = "rr-ignore",
    ignoreSelector: l = null,
    maskAllText: c = !1,
    maskTextClass: u = "rr-mask",
    unmaskTextClass: d = null,
    maskTextSelector: h = null,
    unmaskTextSelector: p = null,
    inlineStylesheet: f = !0,
    maskAllInputs: g,
    maskInputOptions: _,
    slimDOMOptions: b,
    maskAttributeFn: y,
    maskInputFn: S,
    maskTextFn: k,
    maxCanvasSize: w = null,
    packFn: T,
    sampling: I = {},
    dataURLOptions: A = {},
    mousemoveWait: P,
    recordDOM: M = !0,
    recordCanvas: N = !1,
    recordCrossOriginIframes: O = !1,
    recordAfter: U = t.recordAfter === "DOMContentLoaded" ? t.recordAfter : "load",
    userTriggeredOnInput: j = !1,
    collectFonts: $ = !1,
    inlineImages: H = !1,
    plugins: W,
    keepIframeSrcFn: z = () => !1,
    ignoreCSSAttributes: K = new Set([]),
    errorHandler: G,
    onMutation: Y,
    getCanvasManager: Q
  } = t;
  ERw(G);
  const X = O ? window.parent === window : !0;
  let ee = !1;
  if (!X) try {
    window.parent.document && (ee = !1);
  } catch {
    ee = !0;
  }
  if (X && !e) throw new Error("emit function is required");
  if (!X && !ee) return () => {};
  P !== void 0 && I.mousemove === void 0 && (I.mousemove = P), ODe.reset();
  const te = g === !0 ? {
      color: !0,
      date: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
      textarea: !0,
      select: !0,
      radio: !0,
      checkbox: !0
    } : _ !== void 0 ? _ : {},
    ie = b === !0 || b === "all" ? {
      script: !0,
      comment: !0,
      headFavicon: !0,
      headWhitespace: !0,
      headMetaSocial: !0,
      headMetaRobots: !0,
      headMetaHttpEquiv: !0,
      headMetaVerification: !0,
      headMetaAuthorship: b === "all",
      headMetaDescKeywords: b === "all"
    } : b || {};
  bRw();
  let re,
    se = 0;
  const oe = _e => {
    for (const Ee of W || []) Ee.eventProcessor && (_e = Ee.eventProcessor(_e));
    return T && !ee && (_e = T(_e)), _e;
  };
  K$ = (_e, Ee) => {
    const ye = _e;
    if (ye.timestamp = _4i(), BRt[0]?.isFrozen() && ye.type !== jE.FullSnapshot && !(ye.type === jE.IncrementalSnapshot && ye.data.source === ow.Mutation) && BRt.forEach(Te => Te.unfreeze()), X) e?.(oe(ye), Ee);else if (ee) {
      const Te = {
        type: "rrweb",
        event: oe(ye),
        origin: window.location.origin,
        isCheckout: Ee
      };
      window.parent.postMessage(Te, "*");
    }
    if (ye.type === jE.FullSnapshot) re = ye, se = 0;else if (ye.type === jE.IncrementalSnapshot) {
      if (ye.data.source === ow.Mutation && ye.data.isAttachIframe) return;
      se++;
      const Te = i && se >= i,
        Ce = n && re && ye.timestamp - re.timestamp > n;
      (Te || Ce) && ge(!0);
    }
  };
  const le = _e => {
      K$({
        type: jE.IncrementalSnapshot,
        data: {
          source: ow.Mutation,
          ..._e
        }
      });
    },
    ce = _e => K$({
      type: jE.IncrementalSnapshot,
      data: {
        source: ow.Scroll,
        ..._e
      }
    }),
    ae = _e => K$({
      type: jE.IncrementalSnapshot,
      data: {
        source: ow.CanvasMutation,
        ..._e
      }
    }),
    de = _e => K$({
      type: jE.IncrementalSnapshot,
      data: {
        source: ow.AdoptedStyleSheet,
        ..._e
      }
    }),
    ue = new wEv({
      mutationCb: le,
      adoptedStyleSheetCb: de
    }),
    pe = typeof __RRWEB_EXCLUDE_IFRAME__ == "boolean" && __RRWEB_EXCLUDE_IFRAME__ ? new _Ev() : new bEv({
      mirror: ODe,
      mutationCb: le,
      stylesheetManager: ue,
      recordCrossOriginIframes: O,
      wrappedEmit: K$
    });
  for (const _e of W || []) _e.getMirror && _e.getMirror({
    nodeMirror: ODe,
    crossOriginIframeMirror: pe.crossOriginIframeMirror,
    crossOriginIframeStyleMirror: pe.crossOriginIframeStyleMirror
  });
  const me = new CEv(),
    fe = jRw(Q, {
      mirror: ODe,
      win: window,
      mutationCb: _e => K$({
        type: jE.IncrementalSnapshot,
        data: {
          source: ow.CanvasMutation,
          ..._e
        }
      }),
      recordCanvas: N,
      blockClass: r,
      blockSelector: s,
      unblockSelector: o,
      maxCanvasSize: w,
      sampling: I.canvas,
      dataURLOptions: A,
      errorHandler: G
    }),
    be = typeof __RRWEB_EXCLUDE_SHADOW_DOM__ == "boolean" && __RRWEB_EXCLUDE_SHADOW_DOM__ ? new yEv() : new SEv({
      mutationCb: le,
      scrollCb: ce,
      bypassOptions: {
        onMutation: Y,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: c,
        maskTextClass: u,
        unmaskTextClass: d,
        maskTextSelector: h,
        unmaskTextSelector: p,
        inlineStylesheet: f,
        maskInputOptions: te,
        dataURLOptions: A,
        maskAttributeFn: y,
        maskTextFn: k,
        maskInputFn: S,
        recordCanvas: N,
        inlineImages: H,
        sampling: I,
        slimDOMOptions: ie,
        iframeManager: pe,
        stylesheetManager: ue,
        canvasManager: fe,
        keepIframeSrcFn: z,
        processedNodeManager: me,
        ignoreCSSAttributes: K
      },
      mirror: ODe
    }),
    ge = (_e = !1) => {
      if (!M) return;
      K$({
        type: jE.Meta,
        data: {
          href: window.location.href,
          width: cTv(),
          height: lTv()
        }
      }, _e), ue.reset(), be.init(), BRt.forEach(ye => ye.lock());
      const Ee = vRw(document, {
        mirror: ODe,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: c,
        maskTextClass: u,
        unmaskTextClass: d,
        maskTextSelector: h,
        unmaskTextSelector: p,
        inlineStylesheet: f,
        maskAllInputs: te,
        maskAttributeFn: y,
        maskInputFn: S,
        maskTextFn: k,
        slimDOM: ie,
        dataURLOptions: A,
        recordCanvas: N,
        inlineImages: H,
        onSerialize: ye => {
          hTv(ye, ODe) && pe.addIframe(ye), pTv(ye, ODe) && ue.trackLinkElement(ye), LJl(ye) && be.addShadowRoot(ye.shadowRoot, document);
        },
        onIframeLoad: (ye, Te) => {
          pe.attachIframe(ye, Te), ye.contentWindow && fe.addWindow(ye.contentWindow), be.observeAttachShadow(ye);
        },
        onStylesheetLoad: (ye, Te) => {
          ue.attachLinkElement(ye, Te);
        },
        onBlockedImageLoad: (ye, Te, {
          width: Ce,
          height: De
        }) => {
          le({
            adds: [],
            removes: [],
            texts: [],
            attributes: [{
              id: Te.id,
              attributes: {
                style: {
                  width: `${Ce}px`,
                  height: `${De}px`
                }
              }
            }]
          });
        },
        keepIframeSrcFn: z,
        ignoreCSSAttributes: K
      });
      if (!Ee) return console.warn("Failed to snapshot the document");
      K$({
        type: jE.FullSnapshot,
        data: {
          node: Ee,
          initialOffset: aTv(window)
        }
      }), BRt.forEach(ye => ye.unlock()), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ue.adoptStyleSheets(document.adoptedStyleSheets, ODe.getId(document));
    };
  gPs = ge;
  try {
    const _e = [],
      Ee = Te => NR(BRw)({
        onMutation: Y,
        mutationCb: le,
        mousemoveCb: (Ce, De) => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: De,
            positions: Ce
          }
        }),
        mouseInteractionCb: Ce => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: ow.MouseInteraction,
            ...Ce
          }
        }),
        scrollCb: ce,
        viewportResizeCb: Ce => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: ow.ViewportResize,
            ...Ce
          }
        }),
        inputCb: Ce => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: ow.Input,
            ...Ce
          }
        }),
        mediaInteractionCb: Ce => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: ow.MediaInteraction,
            ...Ce
          }
        }),
        styleSheetRuleCb: Ce => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: ow.StyleSheetRule,
            ...Ce
          }
        }),
        styleDeclarationCb: Ce => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: ow.StyleDeclaration,
            ...Ce
          }
        }),
        canvasMutationCb: ae,
        fontCb: Ce => K$({
          type: jE.IncrementalSnapshot,
          data: {
            source: ow.Font,
            ...Ce
          }
        }),
        selectionCb: Ce => {
          K$({
            type: jE.IncrementalSnapshot,
            data: {
              source: ow.Selection,
              ...Ce
            }
          });
        },
        customElementCb: Ce => {
          K$({
            type: jE.IncrementalSnapshot,
            data: {
              source: ow.CustomElement,
              ...Ce
            }
          });
        },
        blockClass: r,
        ignoreClass: a,
        ignoreSelector: l,
        maskAllText: c,
        maskTextClass: u,
        unmaskTextClass: d,
        maskTextSelector: h,
        unmaskTextSelector: p,
        maskInputOptions: te,
        inlineStylesheet: f,
        sampling: I,
        recordDOM: M,
        recordCanvas: N,
        inlineImages: H,
        userTriggeredOnInput: j,
        collectFonts: $,
        doc: Te,
        maskAttributeFn: y,
        maskInputFn: S,
        maskTextFn: k,
        keepIframeSrcFn: z,
        blockSelector: s,
        unblockSelector: o,
        slimDOMOptions: ie,
        dataURLOptions: A,
        mirror: ODe,
        iframeManager: pe,
        stylesheetManager: ue,
        shadowDomManager: be,
        processedNodeManager: me,
        canvasManager: fe,
        ignoreCSSAttributes: K,
        plugins: W?.filter(Ce => Ce.observer)?.map(Ce => ({
          observer: Ce.observer,
          options: Ce.options,
          callback: De => K$({
            type: jE.Plugin,
            data: {
              plugin: Ce.name,
              payload: De
            }
          })
        })) || []
      }, {});
    pe.addLoadListener(Te => {
      try {
        _e.push(Ee(Te.contentDocument));
      } catch (Ce) {
        console.warn(Ce);
      }
    });
    const ye = () => {
      ge(), _e.push(Ee(document));
    };
    return document.readyState === "interactive" || document.readyState === "complete" ? ye() : (_e.push(Nme("DOMContentLoaded", () => {
      K$({
        type: jE.DomContentLoaded,
        data: {}
      }), U === "DOMContentLoaded" && ye();
    })), _e.push(Nme("load", () => {
      K$({
        type: jE.Load,
        data: {}
      }), U === "load" && ye();
    }, window))), () => {
      _e.forEach(Te => Te()), me.destroy(), gPs = void 0, re = void 0, IRw();
    };
  } catch (_e) {
    console.warn(_e);
  }
}
function URw(t) {
  if (!gPs) throw new Error("please take full snapshot after start recording");
  gPs(t);
}
function jRw(t, e) {
  try {
    return t ? t(e) : new cec();
  } catch {
    return console.warn("Unable to initialize CanvasManager"), new cec();
  }
}
function UJl(t) {
  return t > 9999999999 ? t : t * 1e3;
}
function jJl(t) {
  return t > 9999999999 ? t / 1e3 : t;
}
function m4i(t, e) {
  e.category !== "sentry.transaction" && (["ui.click", "ui.input"].includes(e.category) ? t.triggerUserActivity() : t.checkAndHandleExpiredSession(), t.addUpdate(() => (t.throttledAddEvent({
    type: jE.Custom,
    timestamp: (e.timestamp || 0) * 1e3,
    data: {
      tag: "breadcrumb",
      payload: wte(e, 10, 1e3)
    }
  }), e.category === "console")));
}
function wTv(t) {
  return t.closest(xEv) || t;
}
function CTv(t) {
  const e = TTv(t);
  return !e || !(e instanceof Element) ? e : wTv(e);
}
function TTv(t) {
  return $Rw(t) ? t.target : t;
}
function $Rw(t) {
  return typeof t == "object" && !!t && "target" in t;
}
function HRw(t) {
  return URt || (URt = [], WRw()), URt.push(t), () => {
    const e = URt ? URt.indexOf(t) : -1;
    e > -1 && URt.splice(e, 1);
  };
}
function WRw() {
  cD(y5, "open", function (t) {
    return function (...e) {
      if (URt) try {
        URt.forEach(n => n());
      } catch {}
      return t.apply(y5, e);
    };
  });
}
function GRw(t, e, n) {
  t.handleClick(e, n);
}
function qRw(t, e) {
  return !!(!PEv.includes(t.tagName) || t.tagName === "INPUT" && !["submit", "button"].includes(t.getAttribute("type") || "") || t.tagName === "A" && (t.hasAttribute("download") || t.hasAttribute("target") && t.getAttribute("target") !== "_self") || e && t.matches(e));
}
function zRw(t) {
  return !!(t.data && typeof t.data.nodeId == "number" && t.timestamp);
}
function ETv() {
  return Date.now() / 1e3;
}
function VRw(t, e) {
  try {
    if (!KRw(e)) return;
    const {
      source: n
    } = e.data;
    if (AEv.has(n) && t.registerMutation(e.timestamp), n === ow.Scroll && t.registerScroll(e.timestamp), YRw(e)) {
      const {
          type: i,
          id: r
        } = e.data,
        s = tdt.mirror.getNode(r);
      s instanceof HTMLElement && i === pce.Click && t.registerClick(s);
    }
  } catch {}
}
function KRw(t) {
  return t.type === EEv;
}
function YRw(t) {
  return t.data.source === ow.MouseInteraction;
}
function GKe(t) {
  return {
    timestamp: Date.now() / 1e3,
    type: "default",
    ...t
  };
}
function XRw(t) {
  const e = {};
  !t["data-sentry-component"] && t["data-sentry-element"] && (t["data-sentry-component"] = t["data-sentry-element"]);
  for (const n in t) if (MEv.has(n)) {
    let i = n;
    (n === "data-testid" || n === "data-test-id") && (i = "testId"), e[i] = t[n];
  }
  return e;
}
function ITv(t, e) {
  const n = tdt.mirror.getId(t),
    i = n && tdt.mirror.getNode(n),
    r = i && tdt.mirror.getMeta(i),
    s = r && JRw(r) ? r : null;
  return {
    message: e,
    data: s ? {
      nodeId: n,
      node: {
        id: n,
        tagName: s.tagName,
        textContent: Array.from(s.childNodes).map(o => o.type === vPs.Text && o.textContent).filter(Boolean).map(o => o.trim()).join(""),
        attributes: XRw(s.attributes)
      }
    } : {}
  };
}
function QRw(t) {
  const {
    target: e,
    message: n
  } = ZRw(t);
  return GKe({
    category: `ui.${t.name}`,
    ...ITv(e, n)
  });
}
function ZRw(t) {
  const e = t.name === "click";
  let n,
    i = null;
  try {
    i = e ? CTv(t.event) : TTv(t.event), n = Rse(i, {
      maxStringLength: 200
    }) || "<unknown>";
  } catch {
    n = "<unknown>";
  }
  return {
    target: i,
    message: n
  };
}
function JRw(t) {
  return t.type === vPs.Element;
}
function e2w(t, e) {
  if (!t.isEnabled()) return;
  t.updateUserActivity();
  const n = t2w(e);
  n && m4i(t, n);
}
function t2w(t) {
  const {
    metaKey: e,
    shiftKey: n,
    ctrlKey: i,
    altKey: r,
    key: s,
    target: o
  } = t;
  if (!o || n2w(o) || !s) return null;
  const a = e || i || r,
    l = s.length === 1;
  if (!a && l) return null;
  const c = Rse(o, {
      maxStringLength: 200
    }) || "<unknown>",
    u = ITv(o, c);
  return GKe({
    category: "ui.keyDown",
    message: c,
    data: {
      ...u.data,
      metaKey: e,
      shiftKey: n,
      ctrlKey: i,
      altKey: r,
      key: s
    }
  });
}
function n2w(t) {
  return t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable;
}
function $Jl(t, e) {
  return ({
    metric: n
  }) => void e.replayPerformanceEntries.push(t(n));
}
function i2w(t) {
  return t.map(r2w).filter(Boolean);
}
function r2w(t) {
  const e = NEv[t.entryType];
  return e ? e(t) : null;
}
function r6n(t) {
  return ((az() || y5.performance.timeOrigin) + t) / 1e3;
}
function s2w(t) {
  const {
      duration: e,
      entryType: n,
      name: i,
      startTime: r
    } = t,
    s = r6n(r);
  return {
    type: n,
    name: i,
    start: s,
    end: s + e,
    data: void 0
  };
}
function o2w(t) {
  const {
    entryType: e,
    name: n,
    decodedBodySize: i,
    duration: r,
    domComplete: s,
    encodedBodySize: o,
    domContentLoadedEventStart: a,
    domContentLoadedEventEnd: l,
    domInteractive: c,
    loadEventStart: u,
    loadEventEnd: d,
    redirectCount: h,
    startTime: p,
    transferSize: f,
    type: g
  } = t;
  return r === 0 ? null : {
    type: `${e}.${g}`,
    start: r6n(p),
    end: r6n(s),
    name: n,
    data: {
      size: f,
      decodedBodySize: i,
      encodedBodySize: o,
      duration: r,
      domInteractive: c,
      domContentLoadedEventStart: a,
      domContentLoadedEventEnd: l,
      loadEventStart: u,
      loadEventEnd: d,
      domComplete: s,
      redirectCount: h
    }
  };
}
function a2w(t) {
  const {
    entryType: e,
    initiatorType: n,
    name: i,
    responseEnd: r,
    startTime: s,
    decodedBodySize: o,
    encodedBodySize: a,
    responseStatus: l,
    transferSize: c
  } = t;
  return ["fetch", "xmlhttprequest"].includes(n) ? null : {
    type: `${e}.${n}`,
    start: r6n(s),
    end: r6n(r),
    name: i,
    data: {
      size: c,
      statusCode: l,
      decodedBodySize: o,
      encodedBodySize: a
    }
  };
}
function l2w(t) {
  const e = t.entries[t.entries.length - 1],
    n = e?.element ? [e.element] : void 0;
  return HJl(t, "largest-contentful-paint", n);
}
function c2w(t) {
  return t.sources !== void 0;
}
function u2w(t) {
  const e = [],
    n = [];
  for (const i of t.entries) if (c2w(i)) {
    const r = [];
    for (const s of i.sources) if (s.node) {
      n.push(s.node);
      const o = tdt.mirror.getId(s.node);
      o && r.push(o);
    }
    e.push({
      value: i.value,
      nodeIds: r.length ? r : void 0
    });
  }
  return HJl(t, "cumulative-layout-shift", n, e);
}
function d2w(t) {
  const e = t.entries[t.entries.length - 1],
    n = e?.target ? [e.target] : void 0;
  return HJl(t, "interaction-to-next-paint", n);
}
function HJl(t, e, n, i) {
  const r = t.value,
    s = t.rating,
    o = r6n(r);
  return {
    type: "web-vital",
    name: e,
    start: o,
    end: o,
    data: {
      value: r,
      size: r,
      rating: s,
      nodeIds: n ? n.map(a => tdt.mirror.getId(a)) : void 0,
      attributions: i
    }
  };
}
function h2w(t) {
  const e = new WeakSet();
  function n(s) {
    e.has(s) || (e.add(s), t.performanceEntries.push(s));
  }
  function i({
    entries: s
  }) {
    s.forEach(n);
  }
  const r = [];
  return ["navigation", "paint", "resource"].forEach(s => {
    r.push(W_t(s, i));
  }), r.push(vPo($Jl(l2w, t)), gPo($Jl(u2w, t)), mhd($Jl(d2w, t))), () => {
    r.forEach(s => s());
  };
}
function p2w() {
  const t = new Blob([LEv]);
  return URL.createObjectURL(t);
}
function WJl(t, e = "info") {
  Tj({
    category: "console",
    data: {
      logger: "replay"
    },
    level: e,
    message: `${y4i}${t}`
  }, {
    level: e
  });
}
function m2w() {
  let t = !1,
    e = !1;
  const n = {
    exception: () => {},
    infoTick: () => {},
    setConfig: i => {
      t = !!i.captureExceptions, e = !!i.traceInternals;
    }
  };
  return a0 ? (uec.forEach(i => {
    n[i] = (...r) => {
      so[i](y4i, ...r), e && WJl(r.join(""), opn(i));
    };
  }), n.exception = (i, ...r) => {
    r.length && n.error && n.error(...r), so.error(y4i, i), t ? mv(i, {
      mechanism: {
        handled: !0,
        type: "auto.function.replay.debug"
      }
    }) : e && WJl(i, "error");
  }, n.infoTick = (...i) => {
    so.log(y4i, ...i), e && setTimeout(() => WJl(i[0]), 0);
  }) : uec.forEach(i => {
    n[i] = () => {};
  }), n;
}
function f2w({
  useCompression: t,
  workerUrl: e
}) {
  if (t && window.Worker) {
    const n = g2w(e);
    if (n) return n;
  }
  return a0 && l0.log("Using simple buffer"), new dec();
}
function g2w(t) {
  try {
    const e = t || v2w();
    if (!e) return;
    a0 && l0.log(`Using compression worker${t ? ` from ${t}` : ""}`);
    const n = new Worker(e);
    return new BEv(n);
  } catch (e) {
    a0 && l0.exception(e, "Failed to create compression worker");
  }
}
function v2w() {
  return typeof __SENTRY_EXCLUDE_REPLAY_WORKER__ > "u" || !__SENTRY_EXCLUDE_REPLAY_WORKER__ ? p2w() : "";
}
function GJl() {
  try {
    return "sessionStorage" in y5 && !!y5.sessionStorage;
  } catch {
    return !1;
  }
}
function _2w(t) {
  b2w(), t.session = void 0;
}
function b2w() {
  if (GJl()) try {
    y5.sessionStorage.removeItem(hPs);
  } catch {}
}
function xTv(t) {
  return t === void 0 ? !1 : Math.random() < t;
}
function aPs(t) {
  if (GJl()) try {
    y5.sessionStorage.setItem(hPs, JSON.stringify(t));
  } catch {}
}
function ATv(t) {
  const e = Date.now(),
    n = t.id || rM(),
    i = t.started || e,
    r = t.lastActivity || e,
    s = t.segmentId || 0,
    o = t.sampled,
    a = t.previousSessionId,
    l = t.dirty || !1;
  return {
    id: n,
    started: i,
    lastActivity: r,
    segmentId: s,
    sampled: o,
    previousSessionId: a,
    dirty: l
  };
}
function y2w(t, e) {
  return xTv(t) ? "session" : e ? "buffer" : !1;
}
function RTv({
  sessionSampleRate: t,
  allowBuffering: e,
  stickySession: n = !1
}, {
  previousSessionId: i
} = {}) {
  const r = y2w(t, e),
    s = ATv({
      sampled: r,
      previousSessionId: i
    });
  return n && aPs(s), s;
}
function S2w() {
  if (!GJl()) return null;
  try {
    const t = y5.sessionStorage.getItem(hPs);
    if (!t) return null;
    const e = JSON.parse(t);
    return a0 && l0.infoTick("Loading existing session"), ATv(e);
  } catch {
    return null;
  }
}
function qJl(t, e, n = +new Date()) {
  return t === null || e === void 0 || e < 0 ? !0 : e === 0 ? !1 : t + e <= n;
}
function PTv(t, {
  maxReplayDuration: e,
  sessionIdleExpire: n,
  targetTime: i = Date.now()
}) {
  return qJl(t.started, e, i) || qJl(t.lastActivity, n, i);
}
function MTv(t, {
  sessionIdleExpire: e,
  maxReplayDuration: n
}) {
  return !(!PTv(t, {
    sessionIdleExpire: e,
    maxReplayDuration: n
  }) || t.sampled === "buffer" && t.segmentId === 0);
}
function zJl({
  sessionIdleExpire: t,
  maxReplayDuration: e,
  previousSessionId: n
}, i) {
  const r = i.stickySession && S2w();
  return r ? MTv(r, {
    sessionIdleExpire: t,
    maxReplayDuration: e
  }) ? (a0 && l0.infoTick("Session in sessionStorage is expired, creating new one..."), RTv(i, {
    previousSessionId: r.id
  })) : r : (a0 && l0.infoTick("Creating new session"), RTv(i, {
    previousSessionId: n
  }));
}
function k2w(t) {
  return t.type === jE.Custom;
}
function VJl(t, e, n) {
  return NTv(t, e) ? (DTv(t, e, n), !0) : !1;
}
function w2w(t, e, n) {
  return NTv(t, e) ? DTv(t, e, n) : Promise.resolve(null);
}
async function DTv(t, e, n) {
  const {
    eventBuffer: i
  } = t;
  if (!i || i.waitForCheckout && !n) return null;
  const r = t.recordingMode === "buffer";
  try {
    n && r && i.clear(), n && (i.hasCheckout = !0, i.waitForCheckout = !1);
    const s = t.getOptions(),
      o = C2w(e, s.beforeAddRecordingEvent);
    return o ? await i.addEvent(o) : void 0;
  } catch (s) {
    const o = s && s instanceof _Ps,
      a = o ? "addEventSizeExceeded" : "addEvent",
      l = lh();
    if (l) {
      const c = o ? "buffer_overflow" : "internal_sdk_error";
      l.recordDroppedEvent(c, "replay");
    }
    if (o && r) return i.clear(), i.waitForCheckout = !0, null;
    t.handleException(s), await t.stop({
      reason: a
    });
  }
}
function NTv(t, e) {
  if (!t.eventBuffer || t.isPaused() || !t.isEnabled()) return !1;
  const n = UJl(e.timestamp);
  return n + t.timeouts.sessionIdlePause < Date.now() ? !1 : n > t.getContext().initialTimestamp + t.getOptions().maxReplayDuration ? (a0 && l0.infoTick(`Skipping event with timestamp ${n} because it is after maxReplayDuration`), !1) : !0;
}
function C2w(t, e) {
  try {
    if (typeof e == "function" && k2w(t)) return e(t);
  } catch (n) {
    return a0 && l0.exception(n, "An error occurred in the `beforeAddRecordingEvent` callback, skipping the event..."), null;
  }
  return t;
}
function KJl(t) {
  return !t.type;
}
function YJl(t) {
  return t.type === "transaction";
}
function T2w(t) {
  return t.type === "replay_event";
}
function LTv(t) {
  return t.type === "feedback";
}
function E2w(t) {
  return (e, n) => {
    if (!t.isEnabled() || !KJl(e) && !YJl(e)) return;
    const i = n.statusCode;
    if (!(!i || i < 200 || i >= 300)) {
      if (YJl(e)) {
        I2w(t, e);
        return;
      }
      x2w(t, e);
    }
  };
}
function I2w(t, e) {
  const n = t.getContext();
  e.contexts?.trace?.trace_id && n.traceIds.size < 100 && n.traceIds.add(e.contexts.trace.trace_id);
}
function x2w(t, e) {
  const n = t.getContext();
  if (e.event_id && n.errorIds.size < 100 && n.errorIds.add(e.event_id), t.recordingMode !== "buffer" || !e.tags || !e.tags.replayId) return;
  const {
    beforeErrorSampling: i
  } = t.getOptions();
  typeof i == "function" && !i(e) || rei(async () => {
    try {
      await t.sendBufferedReplayOrFlush();
    } catch (r) {
      t.handleException(r);
    }
  });
}
function A2w(t) {
  return e => {
    !t.isEnabled() || !KJl(e) || R2w(t, e);
  };
}
function R2w(t, e) {
  const n = e.exception?.values?.[0]?.value;
  if (typeof n == "string" && (n.match(/(reactjs\.org\/docs\/error-decoder\.html\?invariant=|react\.dev\/errors\/)(418|419|422|423|425)/) || n.match(/(does not match server-rendered HTML|Hydration failed because)/i))) {
    const i = GKe({
      category: "replay.hydrate-error",
      data: {
        url: fke()
      }
    });
    m4i(t, i);
  }
}
function P2w(t) {
  const e = lh();
  e && e.on("beforeAddBreadcrumb", n => M2w(t, n));
}
function M2w(t, e) {
  if (!t.isEnabled() || !OTv(e)) return;
  const n = D2w(e);
  n && m4i(t, n);
}
function D2w(t) {
  return !OTv(t) || ["fetch", "xhr", "sentry.event", "sentry.transaction"].includes(t.category) || t.category.startsWith("ui.") ? null : t.category === "console" ? N2w(t) : GKe(t);
}
function N2w(t) {
  const e = t.data?.arguments;
  if (!Array.isArray(e) || e.length === 0) return GKe(t);
  let n = !1;
  const i = e.map(r => {
    if (!r) return r;
    if (typeof r == "string") return r.length > v4i ? (n = !0, `${r.slice(0, v4i)}\u2026`) : r;
    if (typeof r == "object") try {
      const s = wte(r, 7);
      return JSON.stringify(s).length > v4i ? (n = !0, `${JSON.stringify(s, null, 2).slice(0, v4i)}\u2026`) : s;
    } catch {}
    return r;
  });
  return GKe({
    ...t,
    data: {
      ...t.data,
      arguments: i,
      ...(n ? {
        _meta: {
          warnings: ["CONSOLE_ARG_TRUNCATED"]
        }
      } : {})
    }
  });
}
function OTv(t) {
  return !!t.category;
}
function L2w(t, e) {
  return t.type || !t.exception?.values?.length ? !1 : !!e.originalException?.__rrweb__;
}
function FTv() {
  const t = qb().getPropagationContext().dsc;
  t && delete t.replay_id;
  const e = HN();
  if (e) {
    const n = yke(e);
    delete n.replay_id;
  }
}
function O2w(t, e) {
  t.triggerUserActivity(), t.addUpdate(() => e.timestamp ? (t.throttledAddEvent({
    type: jE.Custom,
    timestamp: e.timestamp * 1e3,
    data: {
      tag: "breadcrumb",
      payload: {
        timestamp: e.timestamp,
        type: "default",
        category: "sentry.feedback",
        data: {
          feedbackId: e.event_id
        }
      }
    }
  }), !1) : !0);
}
function F2w(t, e) {
  return t.recordingMode !== "buffer" || e.message === pPs || !e.exception || e.type ? !1 : xTv(t.getOptions().errorSampleRate);
}
function B2w(t) {
  return Object.assign((e, n) => {
    if (!t.isEnabled() || t.isPaused()) return e;
    if (T2w(e)) return delete e.breadcrumbs, e;
    if (!KJl(e) && !YJl(e) && !LTv(e)) return e;
    if (!t.checkAndHandleExpiredSession()) return FTv(), e;
    if (LTv(e)) return t.flush(), e.contexts.feedback.replay_id = t.getSessionId(), O2w(t, e), e;
    if (L2w(e, n) && !t.getOptions()._experiments.captureExceptions) return a0 && l0.log("Ignoring error from rrweb internals", e), null;
    const r = F2w(t, e);
    if ((r || t.recordingMode === "session") && (e.tags = {
      ...e.tags,
      replayId: t.getSessionId()
    }), r && t.recordingMode === "buffer" && t.session?.sampled === "buffer") {
      const o = t.session;
      o.dirty = !0, t.getOptions().stickySession && aPs(o);
    }
    return e;
  }, {
    id: "Replay"
  });
}
function lPs(t, e) {
  return e.map(({
    type: n,
    start: i,
    end: r,
    name: s,
    data: o
  }) => {
    const a = t.throttledAddEvent({
      type: jE.Custom,
      timestamp: i,
      data: {
        tag: "performanceSpan",
        payload: {
          op: n,
          description: s,
          startTimestamp: i,
          endTimestamp: r,
          data: o
        }
      }
    });
    return typeof a == "string" ? Promise.resolve(null) : a;
  });
}
function U2w(t) {
  const {
      from: e,
      to: n
    } = t,
    i = Date.now() / 1e3;
  return {
    type: "navigation.push",
    start: i,
    end: i,
    name: n,
    data: {
      previous: e
    }
  };
}
function j2w(t) {
  return e => {
    if (!t.isEnabled()) return;
    const n = U2w(e);
    n !== null && (t.getContext().urls.push(n.name), t.triggerUserActivity(), t.addUpdate(() => (lPs(t, [n]), !1)));
  };
}
function $2w(t, e) {
  return a0 && t.getOptions()._experiments.traceInternals ? !1 : x_r(e, lh());
}
function BTv(t, e) {
  t.isEnabled() && e !== null && ($2w(t, e.name) || t.addUpdate(() => (lPs(t, [e]), !0)));
}
function cPs(t) {
  if (!t) return;
  const e = new TextEncoder();
  try {
    if (typeof t == "string") return e.encode(t).length;
    if (t instanceof URLSearchParams) return e.encode(t.toString()).length;
    if (t instanceof FormData) {
      const n = jhd(t);
      return e.encode(n).length;
    }
    if (t instanceof Blob) return t.size;
    if (t instanceof ArrayBuffer) return t.byteLength;
  } catch {}
}
function UTv(t) {
  if (!t) return;
  const e = parseInt(t, 10);
  return isNaN(e) ? void 0 : e;
}
function uPs(t, e) {
  if (!t) return {
    headers: {},
    size: void 0,
    _meta: {
      warnings: [e]
    }
  };
  const n = {
      ...t._meta
    },
    i = n.warnings || [];
  return n.warnings = [...i, e], t._meta = n, t;
}