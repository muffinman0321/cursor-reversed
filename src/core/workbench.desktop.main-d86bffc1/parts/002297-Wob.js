function Wob(e, t = {}) {
  const n = e.doc.defaultView;
  if (!n) return () => {};
  let i;
  e.recordDOM && (i = DCp(e, e.doc));
  const r = Dob(e),
    s = Pob(e),
    o = PCp(e),
    a = Lob(e, {
      win: n
    }),
    c = Nob(e),
    l = Bob(e);
  let u = () => {},
    h = () => {},
    p = () => {},
    g = () => {};
  e.recordDOM && (u = Oob(e, {
    win: n
  }), h = LCp(e, e.doc), p = Fob(e, {
    win: n
  }), e.collectFonts && (g = Uob(e)));
  const f = $ob(e),
    v = Hob(e),
    b = [];
  for (const y of e.plugins) b.push(y.observer(y.callback, n, y.options));
  return hE(() => {
    Rst.forEach(y => y.reset()), Rst.length = 0, i?.disconnect(), r(), s(), o(), a(), c(), l(), u(), h(), p(), g(), f(), v(), b.forEach(y => y());
  });
}
function Qpr(e) {
  return typeof window[e] < "u";
}
function Jpr(e) {
  return !!(typeof window[e] < "u" && window[e].prototype && "insertRule" in window[e].prototype && "deleteRule" in window[e].prototype);
}
function MHe(e = {}) {
  const {
    emit: t,
    checkoutEveryNms: n,
    checkoutEveryNth: i,
    blockClass: r = "rr-block",
    blockSelector: s = null,
    unblockSelector: o = null,
    ignoreClass: a = "rr-ignore",
    ignoreSelector: c = null,
    maskAllText: l = !1,
    maskTextClass: u = "rr-mask",
    unmaskTextClass: h = null,
    maskTextSelector: p = null,
    unmaskTextSelector: g = null,
    inlineStylesheet: f = !0,
    maskAllInputs: v,
    maskInputOptions: b,
    slimDOMOptions: y,
    maskAttributeFn: w,
    maskInputFn: E,
    maskTextFn: x,
    maxCanvasSize: A = null,
    packFn: M,
    sampling: D = {},
    dataURLOptions: L = {},
    mousemoveWait: O,
    recordDOM: F = !0,
    recordCanvas: H = !1,
    recordCrossOriginIframes: B = !1,
    recordAfter: G = e.recordAfter === "DOMContentLoaded" ? e.recordAfter : "load",
    userTriggeredOnInput: j = !1,
    collectFonts: q = !1,
    inlineImages: z = !1,
    plugins: Y,
    keepIframeSrcFn: Z = () => !1,
    ignoreCSSAttributes: X = new Set([]),
    errorHandler: K,
    onMutation: Q,
    getCanvasManager: te
  } = e;
  Rob(K);
  const ee = B ? window.parent === window : !0;
  let ne = !1;
  if (!ee) try {
    window.parent.document && (ne = !1);
  } catch {
    ne = !0;
  }
  if (ee && !t) throw new Error("emit function is required");
  if (!ee && !ne) return () => {};
  O !== void 0 && D.mousemove === void 0 && (D.mousemove = O), zye.reset();
  const oe = v === !0 ? {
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
    } : b !== void 0 ? b : {},
    ce = y === !0 || y === "all" ? {
      script: !0,
      comment: !0,
      headFavicon: !0,
      headWhitespace: !0,
      headMetaSocial: !0,
      headMetaRobots: !0,
      headMetaHttpEquiv: !0,
      headMetaVerification: !0,
      headMetaAuthorship: y === "all",
      headMetaDescKeywords: y === "all"
    } : y || {};
  wob();
  let le,
    ue = 0;
  const de = je => {
    for (const it of Y || []) it.eventProcessor && (je = it.eventProcessor(je));
    return M && !ne && (je = M(je)), je;
  };
  w9 = (je, it) => {
    const Ge = je;
    if (Ge.timestamp = S$n(), Rst[0]?.isFrozen() && Ge.type !== $C.FullSnapshot && !(Ge.type === $C.IncrementalSnapshot && Ge.data.source === AS.Mutation) && Rst.forEach(Xe => Xe.unfreeze()), ee) t?.(de(Ge), it);else if (ne) {
      const Xe = {
        type: "rrweb",
        event: de(Ge),
        origin: window.location.origin,
        isCheckout: it
      };
      window.parent.postMessage(Xe, "*");
    }
    if (Ge.type === $C.FullSnapshot) le = Ge, ue = 0;else if (Ge.type === $C.IncrementalSnapshot) {
      if (Ge.data.source === AS.Mutation && Ge.data.isAttachIframe) return;
      ue++;
      const Xe = i && ue >= i,
        Be = n && le && Ge.timestamp - le.timestamp > n;
      (Xe || Be) && qe(!0);
    }
  };
  const pe = je => {
      w9({
        type: $C.IncrementalSnapshot,
        data: {
          source: AS.Mutation,
          ...je
        }
      });
    },
    fe = je => w9({
      type: $C.IncrementalSnapshot,
      data: {
        source: AS.Scroll,
        ...je
      }
    }),
    me = je => w9({
      type: $C.IncrementalSnapshot,
      data: {
        source: AS.CanvasMutation,
        ...je
      }
    }),
    Ce = je => w9({
      type: $C.IncrementalSnapshot,
      data: {
        source: AS.AdoptedStyleSheet,
        ...je
      }
    }),
    ye = new N0p({
      mutationCb: pe,
      adoptedStyleSheetCb: Ce
    }),
    ke = typeof __RRWEB_EXCLUDE_IFRAME__ == "boolean" && __RRWEB_EXCLUDE_IFRAME__ ? new R0p() : new M0p({
      mirror: zye,
      mutationCb: pe,
      stylesheetManager: ye,
      recordCrossOriginIframes: B,
      wrappedEmit: w9
    });
  for (const je of Y || []) je.getMirror && je.getMirror({
    nodeMirror: zye,
    crossOriginIframeMirror: ke.crossOriginIframeMirror,
    crossOriginIframeStyleMirror: ke.crossOriginIframeStyleMirror
  });
  const Re = new O0p(),
    Ne = job(te, {
      mirror: zye,
      win: window,
      mutationCb: je => w9({
        type: $C.IncrementalSnapshot,
        data: {
          source: AS.CanvasMutation,
          ...je
        }
      }),
      recordCanvas: H,
      blockClass: r,
      blockSelector: s,
      unblockSelector: o,
      maxCanvasSize: A,
      sampling: D.canvas,
      dataURLOptions: L,
      errorHandler: K
    }),
    Ke = typeof __RRWEB_EXCLUDE_SHADOW_DOM__ == "boolean" && __RRWEB_EXCLUDE_SHADOW_DOM__ ? new D0p() : new P0p({
      mutationCb: pe,
      scrollCb: fe,
      bypassOptions: {
        onMutation: Q,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: l,
        maskTextClass: u,
        unmaskTextClass: h,
        maskTextSelector: p,
        unmaskTextSelector: g,
        inlineStylesheet: f,
        maskInputOptions: oe,
        dataURLOptions: L,
        maskAttributeFn: w,
        maskTextFn: x,
        maskInputFn: E,
        recordCanvas: H,
        inlineImages: z,
        sampling: D,
        slimDOMOptions: ce,
        iframeManager: ke,
        stylesheetManager: ye,
        canvasManager: Ne,
        keepIframeSrcFn: Z,
        processedNodeManager: Re,
        ignoreCSSAttributes: X
      },
      mirror: zye
    }),
    qe = (je = !1) => {
      if (!F) return;
      w9({
        type: $C.Meta,
        data: {
          href: window.location.href,
          width: SCp(),
          height: yCp()
        }
      }, je), ye.reset(), Ke.init(), Rst.forEach(Ge => Ge.lock());
      const it = Sob(document, {
        mirror: zye,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: l,
        maskTextClass: u,
        unmaskTextClass: h,
        maskTextSelector: p,
        unmaskTextSelector: g,
        inlineStylesheet: f,
        maskAllInputs: oe,
        maskAttributeFn: w,
        maskInputFn: E,
        maskTextFn: x,
        slimDOM: ce,
        dataURLOptions: L,
        recordCanvas: H,
        inlineImages: z,
        onSerialize: Ge => {
          CCp(Ge, zye) && ke.addIframe(Ge), TCp(Ge, zye) && ye.trackLinkElement(Ge), iGo(Ge) && Ke.addShadowRoot(Ge.shadowRoot, document);
        },
        onIframeLoad: (Ge, Xe) => {
          ke.attachIframe(Ge, Xe), Ge.contentWindow && Ne.addWindow(Ge.contentWindow), Ke.observeAttachShadow(Ge);
        },
        onStylesheetLoad: (Ge, Xe) => {
          ye.attachLinkElement(Ge, Xe);
        },
        onBlockedImageLoad: (Ge, Xe, {
          width: Be,
          height: dt
        }) => {
          pe({
            adds: [],
            removes: [],
            texts: [],
            attributes: [{
              id: Xe.id,
              attributes: {
                style: {
                  width: `${Be}px`,
                  height: `${dt}px`
                }
              }
            }]
          });
        },
        keepIframeSrcFn: Z,
        ignoreCSSAttributes: X
      });
      if (!it) return console.warn("Failed to snapshot the document");
      w9({
        type: $C.FullSnapshot,
        data: {
          node: it,
          initialOffset: bCp(window)
        }
      }), Rst.forEach(Ge => Ge.unlock()), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ye.adoptStyleSheets(document.adoptedStyleSheets, zye.getId(document));
    };
  lmr = qe;
  try {
    const je = [],
      it = Xe => hE(Wob)({
        onMutation: Q,
        mutationCb: pe,
        mousemoveCb: (Be, dt) => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: dt,
            positions: Be
          }
        }),
        mouseInteractionCb: Be => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: AS.MouseInteraction,
            ...Be
          }
        }),
        scrollCb: fe,
        viewportResizeCb: Be => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: AS.ViewportResize,
            ...Be
          }
        }),
        inputCb: Be => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: AS.Input,
            ...Be
          }
        }),
        mediaInteractionCb: Be => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: AS.MediaInteraction,
            ...Be
          }
        }),
        styleSheetRuleCb: Be => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: AS.StyleSheetRule,
            ...Be
          }
        }),
        styleDeclarationCb: Be => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: AS.StyleDeclaration,
            ...Be
          }
        }),
        canvasMutationCb: me,
        fontCb: Be => w9({
          type: $C.IncrementalSnapshot,
          data: {
            source: AS.Font,
            ...Be
          }
        }),
        selectionCb: Be => {
          w9({
            type: $C.IncrementalSnapshot,
            data: {
              source: AS.Selection,
              ...Be
            }
          });
        },
        customElementCb: Be => {
          w9({
            type: $C.IncrementalSnapshot,
            data: {
              source: AS.CustomElement,
              ...Be
            }
          });
        },
        blockClass: r,
        ignoreClass: a,
        ignoreSelector: c,
        maskAllText: l,
        maskTextClass: u,
        unmaskTextClass: h,
        maskTextSelector: p,
        unmaskTextSelector: g,
        maskInputOptions: oe,
        inlineStylesheet: f,
        sampling: D,
        recordDOM: F,
        recordCanvas: H,
        inlineImages: z,
        userTriggeredOnInput: j,
        collectFonts: q,
        doc: Xe,
        maskAttributeFn: w,
        maskInputFn: E,
        maskTextFn: x,
        keepIframeSrcFn: Z,
        blockSelector: s,
        unblockSelector: o,
        slimDOMOptions: ce,
        dataURLOptions: L,
        mirror: zye,
        iframeManager: ke,
        stylesheetManager: ye,
        shadowDomManager: Ke,
        processedNodeManager: Re,
        canvasManager: Ne,
        ignoreCSSAttributes: X,
        plugins: Y?.filter(Be => Be.observer)?.map(Be => ({
          observer: Be.observer,
          options: Be.options,
          callback: dt => w9({
            type: $C.Plugin,
            data: {
              plugin: Be.name,
              payload: dt
            }
          })
        })) || []
      }, {});
    ke.addLoadListener(Xe => {
      try {
        je.push(it(Xe.contentDocument));
      } catch (Be) {
        console.warn(Be);
      }
    });
    const Ge = () => {
      qe(), je.push(it(document));
    };
    return document.readyState === "interactive" || document.readyState === "complete" ? Ge() : (je.push(vne("DOMContentLoaded", () => {
      w9({
        type: $C.DomContentLoaded,
        data: {}
      }), G === "DOMContentLoaded" && Ge();
    })), je.push(vne("load", () => {
      w9({
        type: $C.Load,
        data: {}
      }), G === "load" && Ge();
    }, window))), () => {
      je.forEach(Xe => Xe()), Re.destroy(), lmr = void 0, le = void 0, Mob();
    };
  } catch (je) {
    console.warn(je);
  }
}
function Gob(e) {
  if (!lmr) throw new Error("please take full snapshot after start recording");
  lmr(e);
}
function job(e, t) {
  try {
    return e ? e(t) : new MGo();
  } catch {
    return console.warn("Unable to initialize CanvasManager"), new MGo();
  }
}
function aGo(e) {
  return e > 9999999999 ? e : e * 1e3;
}
function cGo(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function v$n(e, t) {
  t.category !== "sentry.transaction" && (["ui.click", "ui.input"].includes(t.category) ? e.triggerUserActivity() : e.checkAndHandleExpiredSession(), e.addUpdate(() => (e.throttledAddEvent({
    type: $C.Custom,
    timestamp: (t.timestamp || 0) * 1e3,
    data: {
      tag: "breadcrumb",
      payload: gV(t, 10, 1e3)
    }
  }), t.category === "console")));
}
function NCp(e) {
  return e.closest($0p) || e;
}
function OCp(e) {
  const t = FCp(e);
  return !t || !(t instanceof Element) ? t : NCp(t);
}
function FCp(e) {
  return Vob(e) ? e.target : e;
}
function Vob(e) {
  return typeof e == "object" && !!e && "target" in e;
}
function qob(e) {
  return Mst || (Mst = [], zob()), Mst.push(e), () => {
    const t = Mst ? Mst.indexOf(e) : -1;
    t > -1 && Mst.splice(t, 1);
  };
}
function zob() {
  dA(kL, "open", function (e) {
    return function (...t) {
      if (Mst) try {
        Mst.forEach(n => n());
      } catch {}
      return e.apply(kL, t);
    };
  });
}
function Kob(e, t, n) {
  e.handleClick(t, n);
}
function Yob(e, t) {
  return !!(!G0p.includes(e.tagName) || e.tagName === "INPUT" && !["submit", "button"].includes(e.getAttribute("type") || "") || e.tagName === "A" && (e.hasAttribute("download") || e.hasAttribute("target") && e.getAttribute("target") !== "_self") || t && e.matches(t));
}
function Xob(e) {
  return !!(e.data && typeof e.data.nodeId == "number" && e.timestamp);
}
function BCp() {
  return Date.now() / 1e3;
}
function Zob(e, t) {
  try {
    if (!Qob(t)) return;
    const {
      source: n
    } = t.data;
    if (H0p.has(n) && e.registerMutation(t.timestamp), n === AS.Scroll && e.registerScroll(t.timestamp), Job(t)) {
      const {
          type: i,
          id: r
        } = t.data,
        s = MHe.mirror.getNode(r);
      s instanceof HTMLElement && i === dQ.Click && e.registerClick(s);
    }
  } catch {}
}
function Qob(e) {
  return e.type === B0p;
}
function Job(e) {
  return e.data.source === AS.MouseInteraction;
}
function U2e(e) {
  return {
    timestamp: Date.now() / 1e3,
    type: "default",
    ...e
  };
}
function eab(e) {
  const t = {};
  !e["data-sentry-component"] && e["data-sentry-element"] && (e["data-sentry-component"] = e["data-sentry-element"]);
  for (const n in e) if (j0p.has(n)) {
    let i = n;
    (n === "data-testid" || n === "data-test-id") && (i = "testId"), t[i] = e[n];
  }
  return t;
}
function UCp(e, t) {
  const n = MHe.mirror.getId(e),
    i = n && MHe.mirror.getNode(n),
    r = i && MHe.mirror.getMeta(i),
    s = r && iab(r) ? r : null;
  return {
    message: t,
    data: s ? {
      nodeId: n,
      node: {
        id: n,
        tagName: s.tagName,
        textContent: Array.from(s.childNodes).map(o => o.type === umr.Text && o.textContent).filter(Boolean).map(o => o.trim()).join(""),
        attributes: eab(s.attributes)
      }
    } : {}
  };
}
function tab(e) {
  const {
    target: t,
    message: n
  } = nab(e);
  return U2e({
    category: `ui.${e.name}`,
    ...UCp(t, n)
  });
}
function nab(e) {
  const t = e.name === "click";
  let n,
    i = null;
  try {
    i = t ? OCp(e.event) : FCp(e.event), n = cY(i, {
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
function iab(e) {
  return e.type === umr.Element;
}
function rab(e, t) {
  if (!e.isEnabled()) return;
  e.updateUserActivity();
  const n = sab(t);
  n && v$n(e, n);
}
function sab(e) {
  const {
    metaKey: t,
    shiftKey: n,
    ctrlKey: i,
    altKey: r,
    key: s,
    target: o
  } = e;
  if (!o || oab(o) || !s) return null;
  const a = t || i || r,
    c = s.length === 1;
  if (!a && c) return null;
  const l = cY(o, {
      maxStringLength: 200
    }) || "<unknown>",
    u = UCp(o, l);
  return U2e({
    category: "ui.keyDown",
    message: l,
    data: {
      ...u.data,
      metaKey: t,
      shiftKey: n,
      ctrlKey: i,
      altKey: r,
      key: s
    }
  });
}
function oab(e) {
  return e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable;
}
function lGo(e, t) {
  return ({
    metric: n
  }) => void t.replayPerformanceEntries.push(e(n));
}
function aab(e) {
  return e.map(cab).filter(Boolean);
}
function cab(e) {
  const t = q0p[e.entryType];
  return t ? t(e) : null;
}
function ZZt(e) {
  return ((wU() || kL.performance.timeOrigin) + e) / 1e3;
}
function lab(e) {
  const {
      duration: t,
      entryType: n,
      name: i,
      startTime: r
    } = e,
    s = ZZt(r);
  return {
    type: n,
    name: i,
    start: s,
    end: s + t,
    data: void 0
  };
}
function uab(e) {
  const {
    entryType: t,
    name: n,
    decodedBodySize: i,
    duration: r,
    domComplete: s,
    encodedBodySize: o,
    domContentLoadedEventStart: a,
    domContentLoadedEventEnd: c,
    domInteractive: l,
    loadEventStart: u,
    loadEventEnd: h,
    redirectCount: p,
    startTime: g,
    transferSize: f,
    type: v
  } = e;
  return r === 0 ? null : {
    type: `${t}.${v}`,
    start: ZZt(g),
    end: ZZt(s),
    name: n,
    data: {
      size: f,
      decodedBodySize: i,
      encodedBodySize: o,
      duration: r,
      domInteractive: l,
      domContentLoadedEventStart: a,
      domContentLoadedEventEnd: c,
      loadEventStart: u,
      loadEventEnd: h,
      domComplete: s,
      redirectCount: p
    }
  };
}
function dab(e) {
  const {
    entryType: t,
    initiatorType: n,
    name: i,
    responseEnd: r,
    startTime: s,
    decodedBodySize: o,
    encodedBodySize: a,
    responseStatus: c,
    transferSize: l
  } = e;
  return ["fetch", "xmlhttprequest"].includes(n) ? null : {
    type: `${t}.${n}`,
    start: ZZt(s),
    end: ZZt(r),
    name: i,
    data: {
      size: l,
      statusCode: c,
      decodedBodySize: o,
      encodedBodySize: a
    }
  };
}
function hab(e) {
  const t = e.entries[e.entries.length - 1],
    n = t?.element ? [t.element] : void 0;
  return uGo(e, "largest-contentful-paint", n);
}
function pab(e) {
  return e.sources !== void 0;
}
function mab(e) {
  const t = [],
    n = [];
  for (const i of e.entries) if (pab(i)) {
    const r = [];
    for (const s of i.sources) if (s.node) {
      n.push(s.node);
      const o = MHe.mirror.getId(s.node);
      o && r.push(o);
    }
    t.push({
      value: i.value,
      nodeIds: r.length ? r : void 0
    });
  }
  return uGo(e, "cumulative-layout-shift", n, t);
}
function gab(e) {
  const t = e.entries[e.entries.length - 1],
    n = t?.target ? [t.target] : void 0;
  return uGo(e, "interaction-to-next-paint", n);
}
function uGo(e, t, n, i) {
  const r = e.value,
    s = e.rating,
    o = ZZt(r);
  return {
    type: "web-vital",
    name: t,
    start: o,
    end: o,
    data: {
      value: r,
      size: r,
      rating: s,
      nodeIds: n ? n.map(a => MHe.mirror.getId(a)) : void 0,
      attributions: i
    }
  };
}
function fab(e) {
  const t = new WeakSet();
  function n(s) {
    t.has(s) || (t.add(s), e.performanceEntries.push(s));
  }
  function i({
    entries: s
  }) {
    s.forEach(n);
  }
  const r = [];
  return ["navigation", "paint", "resource"].forEach(s => {
    r.push(PKe(s, i));
  }), r.push(Ies(lGo(hab, e)), Ees(lGo(mab, e)), k9c(lGo(gab, e))), () => {
    r.forEach(s => s());
  };
}
function vab() {
  const e = new Blob([z0p]);
  return URL.createObjectURL(e);
}
function dGo(e, t = "info") {
  v5({
    category: "console",
    data: {
      logger: "replay"
    },
    level: t,
    message: `${w$n}${e}`
  }, {
    level: t
  });
}
function _ab() {
  let e = !1,
    t = !1;
  const n = {
    exception: () => {},
    infoTick: () => {},
    setConfig: i => {
      e = !!i.captureExceptions, t = !!i.traceInternals;
    }
  };
  return Py ? (DGo.forEach(i => {
    n[i] = (...r) => {
      Jr[i](w$n, ...r), t && dGo(r.join(""), YOt(i));
    };
  }), n.exception = (i, ...r) => {
    r.length && n.error && n.error(...r), Jr.error(w$n, i), e ? Jm(i, {
      mechanism: {
        handled: !0,
        type: "auto.function.replay.debug"
      }
    }) : t && dGo(i, "error");
  }, n.infoTick = (...i) => {
    Jr.log(w$n, ...i), t && setTimeout(() => dGo(i[0]), 0);
  }) : DGo.forEach(i => {
    n[i] = () => {};
  }), n;
}
function bab({
  useCompression: e,
  workerUrl: t
}) {
  if (e && window.Worker) {
    const n = yab(t);
    if (n) return n;
  }
  return Py && Ly.log("Using simple buffer"), new PGo();
}
function yab(e) {
  try {
    const t = e || Sab();
    if (!t) return;
    Py && Ly.log(`Using compression worker${e ? ` from ${e}` : ""}`);
    const n = new Worker(t);
    return new X0p(n);
  } catch (t) {
    Py && Ly.exception(t, "Failed to create compression worker");
  }
}
function Sab() {
  return typeof __SENTRY_EXCLUDE_REPLAY_WORKER__ > "u" || !__SENTRY_EXCLUDE_REPLAY_WORKER__ ? vab() : "";
}
function hGo() {
  try {
    return "sessionStorage" in kL && !!kL.sessionStorage;
  } catch {
    return !1;
  }
}
function kab(e) {
  wab(), e.session = void 0;
}
function wab() {
  if (hGo()) try {
    kL.sessionStorage.removeItem(smr);
  } catch {}
}
function $Cp(e) {
  return e === void 0 ? !1 : Math.random() < e;
}
function emr(e) {
  if (hGo()) try {
    kL.sessionStorage.setItem(smr, JSON.stringify(e));
  } catch {}
}
function HCp(e) {
  const t = Date.now(),
    n = e.id || gx(),
    i = e.started || t,
    r = e.lastActivity || t,
    s = e.segmentId || 0,
    o = e.sampled,
    a = e.previousSessionId,
    c = e.dirty || !1;
  return {
    id: n,
    started: i,
    lastActivity: r,
    segmentId: s,
    sampled: o,
    previousSessionId: a,
    dirty: c
  };
}
function Cab(e, t) {
  return $Cp(e) ? "session" : t ? "buffer" : !1;
}
function WCp({
  sessionSampleRate: e,
  allowBuffering: t,
  stickySession: n = !1
}, {
  previousSessionId: i
} = {}) {
  const r = Cab(e, t),
    s = HCp({
      sampled: r,
      previousSessionId: i
    });
  return n && emr(s), s;
}
function Tab() {
  if (!hGo()) return null;
  try {
    const e = kL.sessionStorage.getItem(smr);
    if (!e) return null;
    const t = JSON.parse(e);
    return Py && Ly.infoTick("Loading existing session"), HCp(t);
  } catch {
    return null;
  }
}
function pGo(e, t, n = +new Date()) {
  return e === null || t === void 0 || t < 0 ? !0 : t === 0 ? !1 : e + t <= n;
}
function GCp(e, {
  maxReplayDuration: t,
  sessionIdleExpire: n,
  targetTime: i = Date.now()
}) {
  return pGo(e.started, t, i) || pGo(e.lastActivity, n, i);
}
function jCp(e, {
  sessionIdleExpire: t,
  maxReplayDuration: n
}) {
  return !(!GCp(e, {
    sessionIdleExpire: t,
    maxReplayDuration: n
  }) || e.sampled === "buffer" && e.segmentId === 0);
}
function mGo({
  sessionIdleExpire: e,
  maxReplayDuration: t,
  previousSessionId: n
}, i) {
  const r = i.stickySession && Tab();
  return r ? jCp(r, {
    sessionIdleExpire: e,
    maxReplayDuration: t
  }) ? (Py && Ly.infoTick("Session in sessionStorage is expired, creating new one..."), WCp(i, {
    previousSessionId: r.id
  })) : r : (Py && Ly.infoTick("Creating new session"), WCp(i, {
    previousSessionId: n
  }));
}
function Eab(e) {
  return e.type === $C.Custom;
}
function gGo(e, t, n) {
  return qCp(e, t) ? (VCp(e, t, n), !0) : !1;
}
function Iab(e, t, n) {
  return qCp(e, t) ? VCp(e, t, n) : Promise.resolve(null);
}
async function VCp(e, t, n) {
  const {
    eventBuffer: i
  } = e;
  if (!i || i.waitForCheckout && !n) return null;
  const r = e.recordingMode === "buffer";
  try {
    n && r && i.clear(), n && (i.hasCheckout = !0, i.waitForCheckout = !1);
    const s = e.getOptions(),
      o = xab(t, s.beforeAddRecordingEvent);
    return o ? await i.addEvent(o) : void 0;
  } catch (s) {
    const o = s && s instanceof dmr,
      a = o ? "addEventSizeExceeded" : "addEvent",
      c = Gu();
    if (c) {
      const l = o ? "buffer_overflow" : "internal_sdk_error";
      c.recordDroppedEvent(l, "replay");
    }
    if (o && r) return i.clear(), i.waitForCheckout = !0, null;
    e.handleException(s), await e.stop({
      reason: a
    });
  }
}
function qCp(e, t) {
  if (!e.eventBuffer || e.isPaused() || !e.isEnabled()) return !1;
  const n = aGo(t.timestamp);
  return n + e.timeouts.sessionIdlePause < Date.now() ? !1 : n > e.getContext().initialTimestamp + e.getOptions().maxReplayDuration ? (Py && Ly.infoTick(`Skipping event with timestamp ${n} because it is after maxReplayDuration`), !1) : !0;
}
function xab(e, t) {
  try {
    if (typeof t == "function" && Eab(e)) return t(e);
  } catch (n) {
    return Py && Ly.exception(n, "An error occurred in the `beforeAddRecordingEvent` callback, skipping the event..."), null;
  }
  return e;
}
function fGo(e) {
  return !e.type;
}
function vGo(e) {
  return e.type === "transaction";
}
function Aab(e) {
  return e.type === "replay_event";
}
function zCp(e) {
  return e.type === "feedback";
}
function Rab(e) {
  return (t, n) => {
    if (!e.isEnabled() || !fGo(t) && !vGo(t)) return;
    const i = n.statusCode;
    if (!(!i || i < 200 || i >= 300)) {
      if (vGo(t)) {
        Mab(e, t);
        return;
      }
      Dab(e, t);
    }
  };
}
function Mab(e, t) {
  const n = e.getContext();
  t.contexts?.trace?.trace_id && n.traceIds.size < 100 && n.traceIds.add(t.contexts.trace.trace_id);
}
function Dab(e, t) {
  const n = e.getContext();
  if (t.event_id && n.errorIds.size < 100 && n.errorIds.add(t.event_id), e.recordingMode !== "buffer" || !t.tags || !t.tags.replayId) return;
  const {
    beforeErrorSampling: i
  } = e.getOptions();
  typeof i == "function" && !i(t) || xvn(async () => {
    try {
      await e.sendBufferedReplayOrFlush();
    } catch (r) {
      e.handleException(r);
    }
  });
}
function Pab(e) {
  return t => {
    !e.isEnabled() || !fGo(t) || Lab(e, t);
  };
}
function Lab(e, t) {
  const n = t.exception?.values?.[0]?.value;
  if (typeof n == "string" && (n.match(/(reactjs\.org\/docs\/error-decoder\.html\?invariant=|react\.dev\/errors\/)(418|419|422|423|425)/) || n.match(/(does not match server-rendered HTML|Hydration failed because)/i))) {
    const i = U2e({
      category: "replay.hydrate-error",
      data: {
        url: jle()
      }
    });
    v$n(e, i);
  }
}
function Nab(e) {
  const t = Gu();
  t && t.on("beforeAddBreadcrumb", n => Oab(e, n));
}
function Oab(e, t) {
  if (!e.isEnabled() || !KCp(t)) return;
  const n = Fab(t);
  n && v$n(e, n);
}
function Fab(e) {
  return !KCp(e) || ["fetch", "xhr", "sentry.event", "sentry.transaction"].includes(e.category) || e.category.startsWith("ui.") ? null : e.category === "console" ? Bab(e) : U2e(e);
}
function Bab(e) {
  const t = e.data?.arguments;
  if (!Array.isArray(t) || t.length === 0) return U2e(e);
  let n = !1;
  const i = t.map(r => {
    if (!r) return r;
    if (typeof r == "string") return r.length > y$n ? (n = !0, `${r.slice(0, y$n)}\u2026`) : r;
    if (typeof r == "object") try {
      const s = gV(r, 7);
      return JSON.stringify(s).length > y$n ? (n = !0, `${JSON.stringify(s, null, 2).slice(0, y$n)}\u2026`) : s;
    } catch {}
    return r;
  });
  return U2e({
    ...e,
    data: {
      ...e.data,
      arguments: i,
      ...(n ? {
        _meta: {
          warnings: ["CONSOLE_ARG_TRUNCATED"]
        }
      } : {})
    }
  });
}
function KCp(e) {
  return !!e.category;
}
function Uab(e, t) {
  return e.type || !e.exception?.values?.length ? !1 : !!t.originalException?.__rrweb__;
}
function YCp() {
  const e = tv().getPropagationContext().dsc;
  e && delete e.replay_id;
  const t = bM();
  if (t) {
    const n = Yle(t);
    delete n.replay_id;
  }
}
function $ab(e, t) {
  e.triggerUserActivity(), e.addUpdate(() => t.timestamp ? (e.throttledAddEvent({
    type: $C.Custom,
    timestamp: t.timestamp * 1e3,
    data: {
      tag: "breadcrumb",
      payload: {
        timestamp: t.timestamp,
        type: "default",
        category: "sentry.feedback",
        data: {
          feedbackId: t.event_id
        }
      }
    }
  }), !1) : !0);
}
function Hab(e, t) {
  return e.recordingMode !== "buffer" || t.message === omr || !t.exception || t.type ? !1 : $Cp(e.getOptions().errorSampleRate);
}
function Wab(e) {
  return Object.assign((t, n) => {
    if (!e.isEnabled() || e.isPaused()) return t;
    if (Aab(t)) return delete t.breadcrumbs, t;
    if (!fGo(t) && !vGo(t) && !zCp(t)) return t;
    if (!e.checkAndHandleExpiredSession()) return YCp(), t;
    if (zCp(t)) return e.flush(), t.contexts.feedback.replay_id = e.getSessionId(), $ab(e, t), t;
    if (Uab(t, n) && !e.getOptions()._experiments.captureExceptions) return Py && Ly.log("Ignoring error from rrweb internals", t), null;
    const r = Hab(e, t);
    if ((r || e.recordingMode === "session") && (t.tags = {
      ...t.tags,
      replayId: e.getSessionId()
    }), r && e.recordingMode === "buffer" && e.session?.sampled === "buffer") {
      const o = e.session;
      o.dirty = !0, e.getOptions().stickySession && emr(o);
    }
    return t;
  }, {
    id: "Replay"
  });
}
function tmr(e, t) {
  return t.map(({
    type: n,
    start: i,
    end: r,
    name: s,
    data: o
  }) => {
    const a = e.throttledAddEvent({
      type: $C.Custom,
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
function Gab(e) {
  const {
      from: t,
      to: n
    } = e,
    i = Date.now() / 1e3;
  return {
    type: "navigation.push",
    start: i,
    end: i,
    name: n,
    data: {
      previous: t
    }
  };
}
function jab(e) {
  return t => {
    if (!e.isEnabled()) return;
    const n = Gab(t);
    n !== null && (e.getContext().urls.push(n.name), e.triggerUserActivity(), e.addUpdate(() => (tmr(e, [n]), !1)));
  };
}
function Vab(e, t) {
  return Py && e.getOptions()._experiments.traceInternals ? !1 : G_i(t, Gu());
}
function XCp(e, t) {
  e.isEnabled() && t !== null && (Vab(e, t.name) || e.addUpdate(() => (tmr(e, [t]), !0)));
}
function nmr(e) {
  if (!e) return;
  const t = new TextEncoder();
  try {
    if (typeof e == "string") return t.encode(e).length;
    if (e instanceof URLSearchParams) return t.encode(e.toString()).length;
    if (e instanceof FormData) {
      const n = K9c(e);
      return t.encode(n).length;
    }
    if (e instanceof Blob) return e.size;
    if (e instanceof ArrayBuffer) return e.byteLength;
  } catch {}
}
function ZCp(e) {
  if (!e) return;
  const t = parseInt(e, 10);
  return isNaN(t) ? void 0 : t;
}
function imr(e, t) {
  if (!e) return {
    headers: {},
    size: void 0,
    _meta: {
      warnings: [t]
    }
  };
  const n = {
      ...e._meta
    },
    i = n.warnings || [];
  return n.warnings = [...i, t], e._meta = n, e;
}
function QCp(e, t) {
  if (!t) return null;
  const {
    startTimestamp: n,
    endTimestamp: i,
    url: r,
    method: s,
    statusCode: o,
    request: a,
    response: c
  } = t;
  return {
    type: e,
    start: n / 1e3,
    end: i / 1e3,
    name: r,
    data: {
      method: s,
      statusCode: o,
      request: a,
      response: c
    }
  };
}
function _$n(e) {
  return {
    headers: {},
    size: e,
    _meta: {
      warnings: ["URL_SKIPPED"]
    }
  };
}
function Ast(e, t, n) {
  if (!t && Object.keys(e).length === 0) return;
  if (!t) return {
    headers: e
  };
  if (!n) return {
    headers: e,
    size: t
  };
  const i = {
      headers: e,
      size: t
    },
    {
      body: r,
      warnings: s
    } = qab(n);
  return i.body = r, s?.length && (i._meta = {
    warnings: s
  }), i;
}
function _Go(e, t) {
  return Object.entries(e).reduce((n, [i, r]) => {
    const s = i.toLowerCase();
    return t.includes(s) && e[i] && (n[s] = r), n;
  }, {});
}
function qab(e) {
  if (!e || typeof e != "string") return {
    body: e
  };
  const t = e.length > bGo,
    n = zab(e);
  if (t) {
    const i = e.slice(0, bGo);
    return n ? {
      body: i,
      warnings: ["MAYBE_JSON_TRUNCATED"]
    } : {
      body: `${i}\u2026`,
      warnings: ["TEXT_TRUNCATED"]
    };
  }
  if (n) try {
    return {
      body: JSON.parse(e)
    };
  } catch {}
  return {
    body: e
  };
}
function zab(e) {
  const t = e[0],
    n = e[e.length - 1];
  return t === "[" && n === "]" || t === "{" && n === "}";
}
function rmr(e, t) {
  const n = Kab(e);
  return mV(n, t);
}
function Kab(e, t = kL.document.baseURI) {
  if (e.startsWith("http://") || e.startsWith("https://") || e.startsWith(kL.location.origin)) return e;
  const n = new URL(e, t);
  if (n.origin !== new URL(t).origin) return e;
  const i = n.href;
  return !e.endsWith("/") && i.endsWith("/") ? i.slice(0, -1) : i;
}
async function Yab(e, t, n) {
  try {
    const i = await Zab(e, t, n),
      r = QCp("resource.fetch", i);
    XCp(n.replay, r);
  } catch (i) {
    Py && Ly.exception(i, "Failed to capture fetch breadcrumb");
  }
}
function Xab(e, t) {
  const {
      input: n,
      response: i
    } = t,
    r = n ? Ubi(n) : void 0,
    s = nmr(r),
    o = i ? ZCp(i.headers.get("content-length")) : void 0;
  s !== void 0 && (e.data.request_body_size = s), o !== void 0 && (e.data.response_body_size = o);
}
async function Zab(e, t, n) {
  const i = Date.now(),
    {
      startTimestamp: r = i,
      endTimestamp: s = i
    } = t,
    {
      url: o,
      method: a,
      status_code: c = 0,
      request_body_size: l,
      response_body_size: u
    } = e.data,
    h = rmr(o, n.networkDetailAllowUrls) && !rmr(o, n.networkDetailDenyUrls),
    p = h ? Qab(n, t.input, l) : _$n(l),
    g = await Jab(h, n, t.response, u);
  return {
    startTimestamp: r,
    endTimestamp: s,
    url: o,
    method: a,
    statusCode: c,
    request: p,
    response: g
  };
}
function Qab({
  networkCaptureBodies: e,
  networkRequestHeaders: t
}, n, i) {
  const r = n ? ncb(n, t) : {};
  if (!e) return Ast(r, i, void 0);
  const s = Ubi(n),
    [o, a] = uFt(s, Ly),
    c = Ast(r, i, o);
  return a ? imr(c, a) : c;
}
async function Jab(e, {
  networkCaptureBodies: t,
  networkResponseHeaders: n
}, i, r) {
  if (!e && r !== void 0) return _$n(r);
  const s = i ? JCp(i.headers, n) : {};
  if (!i || !t && r !== void 0) return Ast(s, r, void 0);
  const [o, a] = await tcb(i),
    c = ecb(o, {
      networkCaptureBodies: t,
      responseBodySize: r,
      captureDetails: e,
      headers: s
    });
  return a ? imr(c, a) : c;
}
function ecb(e, {
  networkCaptureBodies: t,
  responseBodySize: n,
  captureDetails: i,
  headers: r
}) {
  try {
    const s = e?.length && n === void 0 ? nmr(e) : n;
    return i ? t ? Ast(r, s, e) : Ast(r, s, void 0) : _$n(s);
  } catch (s) {
    return Py && Ly.exception(s, "Failed to serialize response body"), Ast(r, n, void 0);
  }
}
async function tcb(e) {
  const t = icb(e);
  if (!t) return [void 0, "BODY_PARSE_ERROR"];
  try {
    return [await rcb(t)];
  } catch (n) {
    return n instanceof Error && n.message.indexOf("Timeout") > -1 ? (Py && Ly.warn("Parsing text body from response timed out"), [void 0, "BODY_PARSE_TIMEOUT"]) : (Py && Ly.exception(n, "Failed to get text body from response"), [void 0, "BODY_PARSE_ERROR"]);
  }
}
function JCp(e, t) {
  const n = {};
  return t.forEach(i => {
    e.get(i) && (n[i] = e.get(i));
  }), n;
}
function ncb(e, t) {
  return e.length === 1 && typeof e[0] != "string" ? e0p(e[0], t) : e.length === 2 ? e0p(e[1], t) : {};
}
function e0p(e, t) {
  if (!e) return {};
  const n = e.headers;
  return n ? n instanceof Headers ? JCp(n, t) : Array.isArray(n) ? {} : _Go(n, t) : {};
}
function icb(e) {
  try {
    return e.clone();
  } catch (t) {
    Py && Ly.exception(t, "Failed to clone response body");
  }
}
function rcb(e) {
  return new Promise((t, n) => {
    const i = xvn(() => n(new Error("Timeout while trying to read response body")), 500);
    scb(e).then(r => t(r), r => n(r)).finally(() => clearTimeout(i));
  });
}
async function scb(e) {
  return await e.text();
}