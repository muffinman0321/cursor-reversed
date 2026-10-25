function XlE(t) {
  const e = hqs(29),
    {
      group: n,
      defaultOpen: i
    } = t;
  let r;
  e[0] !== n.disabledCount || e[1] !== n.inactiveCount || e[2] !== n.runningCount ? (r = [], n.runningCount > 0 && r.push(`${n.runningCount} running`), n.disabledCount > 0 && r.push(`${n.disabledCount} disabled`), n.inactiveCount > 0 && r.push(`${n.inactiveCount} inactive`), r.length === 0 && r.push("no extensions"), e[0] = n.disabledCount, e[1] = n.inactiveCount, e[2] = n.runningCount, e[3] = r) : r = e[3];
  const s = r.join(" \xB7 "),
    o = n.totalActivationTime > 0 ? ` \xB7 ${n.totalActivationTime}ms` : "";
  let a, l, c, u, d;
  if (e[4] !== n.extensions) {
    d = [], c = [];
    for (const y of n.extensions) (jlE(y) ? c : d).push(y);
    u = 0, a = 0, l = 0;
    for (const y of c) y.state === "running" ? u = u + 1 : Z5c(y.state) ? a = a + 1 : l = l + 1;
    e[4] = n.extensions, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d;
  } else a = e[5], l = e[6], c = e[7], u = e[8], d = e[9];
  let h;
  e[10] !== a || e[11] !== l || e[12] !== u ? (h = [], u > 0 && h.push(`${u} running`), a > 0 && h.push(`${a} disabled`), l > 0 && h.push(`${l} inactive`), e[10] = a, e[11] = l, e[12] = u, e[13] = h) : h = e[13];
  const f = c.some(QlE) || a > 0 || u > 0;
  let g;
  e[14] !== s || e[15] !== o ? (g = Cre(Jt, {
    color: "tertiary",
    size: "xs",
    children: [s, o]
  }), e[14] = s, e[15] = o, e[16] = g) : g = e[16];
  let _;
  e[17] !== n.extensions.length || e[18] !== n.handle || e[19] !== f || e[20] !== c || e[21] !== h || e[22] !== d ? (_ = n.extensions.length === 0 ? my("div", {
    className: "glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey",
    children: my(Jt, {
      color: "quaternary",
      size: "xs",
      children: "No extensions to display"
    })
  }) : Cre("div", {
    className: "glass-cnij5n",
    children: [d.map(y => my(Jlb, {
      handle: n.handle,
      row: y
    }, y.id)), c.length > 0 && my("div", {
      className: "glass-1om1abp glass-g31tg3 glass-43mhey",
      children: my(ZY, {
        action: "Language support",
        defaultOpen: f,
        details: my(Jt, {
          color: "tertiary",
          size: "xs",
          children: h.join(" \xB7 ")
        }),
        children: my("div", {
          className: "glass-cnij5n",
          children: c.map(y => my(Jlb, {
            handle: n.handle,
            row: y
          }, y.id))
        })
      })
    })]
  }), e[17] = n.extensions.length, e[18] = n.handle, e[19] = f, e[20] = c, e[21] = h, e[22] = d, e[23] = _) : _ = e[23];
  let b;
  return e[24] !== i || e[25] !== n.displayName || e[26] !== g || e[27] !== _ ? (b = my("div", {
    className: "glass-f6zju3 glass-1jkygx glass-cnij5n glass-1o7kk3e",
    children: my(ZY, {
      action: n.displayName,
      defaultOpen: i,
      details: g,
      children: _
    })
  }), e[24] = i, e[25] = n.displayName, e[26] = g, e[27] = _, e[28] = b) : b = e[28], b;
}
function QlE(t) {
  return t.errorCount > 0;
}
function ZlE(t, e) {
  const n = FMv(e.environmentService, e.storageService).filter(l => YMs(l, {
      environmentService: e.environmentService,
      storageService: e.storageService,
      checkGate: e.checkGate
    })),
    i = HlE(e.extensionService, e.marketplaceMap, n);
  let r = 0,
    s = 0,
    o = 0,
    a = 0;
  for (const l of i) r += l.activationTime ?? 0, l.state === "running" ? s += 1 : Z5c(l.state) ? o += 1 : a += 1;
  return {
    workspaceId: t.workspaceId,
    displayName: t.displayName,
    extensions: i,
    totalActivationTime: r,
    runningCount: s,
    disabledCount: o,
    inactiveCount: a,
    handle: t
  };
}
function JlE(t, e) {
  return [...t.filter(n => n.workspaceId !== e.workspaceId), e].sort((n, i) => n.displayName.localeCompare(i.displayName));
}
function ecE({
  workspaceCollectionService: t
}) {
  const [e, n] = BlE([]),
    i = Qlb(new Set()),
    r = Qlb(!1);
  OlE(() => {
    const o = new Pt(),
      a = o.add(new ua()),
      l = i.current;
    let c = !1;
    function u(h, p) {
      const f = h.id;
      if (l.has(f)) return;
      l.add(f);
      const g = new Pt();
      a.set(f, g), t.createWorkspaceReference(h, Oc.Unknown).then(_ => {
        if (g.isDisposed) {
          _.dispose();
          return;
        }
        g.add(_);
        const b = _.object,
          y = {
            extensionService: dg(b, nd),
            extensionsWorkbenchService: dg(b, O$),
            extensionEnablementService: dg(b, mU),
            clipboardService: HO(Sb),
            notificationService: dg(b, el),
            hostService: HO($C),
            environmentService: dg(b, jC),
            experimentService: HO(Pr),
            storageService: dg(b, Vu)
          },
          S = P => y.experimentService.checkFeatureGate(P, {
            disableExposureLog: !0
          }),
          k = new Map(),
          w = () => {
            k.clear();
            for (const P of y.extensionsWorkbenchService.local) k.set(P.identifier.id.toLowerCase(), P);
          };
        w();
        const T = {
            workspaceId: f,
            displayName: p?.displayName ?? f,
            extensionsWorkbenchService: y.extensionsWorkbenchService,
            clipboardService: y.clipboardService,
            notificationService: y.notificationService,
            hostService: y.hostService
          },
          I = {
            extensionService: y.extensionService,
            environmentService: y.environmentService,
            storageService: y.storageService,
            checkGate: S,
            marketplaceMap: k
          },
          A = () => {
            if (a.get(f) !== g) return;
            const P = ZlE(T, I);
            n(M => JlE(M, P));
          };
        g.add(y.extensionService.onDidChangeExtensionsStatus(() => A())), g.add(y.extensionsWorkbenchService.onChange(() => {
          w(), A();
        })), g.add(y.extensionEnablementService.onEnablementChanged(() => A())), g.add(y.experimentService.onDidChangeGates(() => A())), y.extensionsWorkbenchService.queryLocal().then(() => {
          a.get(f) === g && (w(), A());
        }).catch(() => {}), A();
      }).catch(() => {
        l.delete(f), a.deleteAndDispose(f);
      });
    }
    function d() {
      if (!(r.current || c)) {
        r.current = !0;
        try {
          const h = t.getDiagnostics(),
            p = new Map();
          for (const b of h.workspaces) p.set(b.workspaceId, b);
          const f = t.getMaterializedWorkspaceIdentifiers(),
            g = new Set(f.map(b => b.id));
          for (const b of f) u(b, p.get(b.id));
          const _ = [...l].filter(b => !g.has(b));
          if (_.length > 0) {
            for (const b of _) l.delete(b), a.deleteAndDispose(b);
            n(b => b.filter(y => g.has(y.workspaceId)));
          }
        } finally {
          r.current = !1;
        }
      }
    }
    return d(), o.add(t.onDidChangeDiagnostics(() => d())), () => {
      c = !0, o.dispose(), l.clear();
    };
  }, [t]);
  const s = FlE(() => {
    let o = 0,
      a = 0;
    for (const l of e) o += l.runningCount, a += l.disabledCount;
    return {
      running: o,
      disabled: a
    };
  }, [e]);
  return Cre("div", {
    className: "glass-1ua6jya glass-1wd3ewq glass-78zum5 glass-dt5ytf glass-5yr21d glass-1n2onr6",
    children: [my(S$i, {}), Cre("div", {
      className: "glass-6s0dn4 glass-17fyfba glass-1q0q8m5 glass-so031l glass-78zum5 glass-2lah0s glass-ehausa glass-1jkygx glass-1o7kk3e",
      style: {
        height: X9i
      },
      children: [my(Srn, {
        hideWhenFullscreen: !1,
        widthPx: n3s
      }), my($t, {
        name: "extensions",
        size: "base"
      }), my(Jt, {
        size: "sm",
        weight: "semibold",
        children: "Glass Extensions"
      }), Cre(Jt, {
        color: "tertiary",
        size: "xs",
        children: [my("b", {
          children: s.running
        }), " running", s.disabled > 0 && Cre(Q5c, {
          children: [" ", "\xB7 ", my("b", {
            children: s.disabled
          }), " disabled"]
        }), " ", "across ", my("b", {
          children: e.length
        }), " workspace", e.length !== 1 ? "s" : ""]
      }), my("div", {
        className: "glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k"
      })]
    }), my(Uf, {
      className: "glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k glass-2lwn1j",
      maxHeight: "100%",
      children: e.length === 0 ? my("div", {
        className: "glass-6s0dn4 glass-78zum5 glass-l56j7k glass-tgesqp glass-1lg90n0 glass-1dbk7ps glass-1h3bj18",
        children: my(Jt, {
          color: "secondary",
          size: "sm",
          children: "Loading workspaces..."
        })
      }) : my("div", {
        className: "glass-f6zju3 glass-cnij5n",
        children: e.map((o, a) => my(XlE, {
          defaultOpen: a === 0,
          group: o
        }, o.workspaceId))
      })
    })]
  });
}
var ecb,
  J5c,
  tcb,
  ncb,
  tcE = L({
    "running-extensions-window.react.js"() {
      "use strict";

      E(), Rt(), ba(), Ve(), F$(), bs(), FA(), KMs(), QMs(), id(), zd(), gdt(), Yn(), S1(), _I(), ux(), xc(), dy(), fu(), krn(), k$i(), ecb = new Set([...JFo, ...Dbt].map(t => t.toLowerCase())), J5c = {
        running: 0,
        "disabled-workspace-pending-reload": 1,
        "disabled-globally-pending-reload": 1,
        "disabled-workspace": 2,
        "disabled-globally": 2,
        inactive: 3
      }, tcb = 238, ncb = 158;
    }
  });
E(), E();
var icb = {};
fa(icb, {
  BrowserClient: () => ccb,
  SEMANTIC_ATTRIBUTE_SENTRY_OP: () => Ax,
  SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN: () => YE,
  SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE: () => R_t,
  SEMANTIC_ATTRIBUTE_SENTRY_SOURCE: () => tF,
  Scope: () => xOe,
  addBreadcrumb: () => Tj,
  addEventProcessor: () => S_r,
  addIntegration: () => C4t,
  breadcrumbsIntegration: () => dcb,
  browserApiErrorsIntegration: () => hcb,
  browserProfilingIntegration: () => iub,
  browserSessionIntegration: () => mcb,
  browserTracingIntegration: () => pdE,
  captureConsoleIntegration: () => O_r,
  captureEvent: () => kke,
  captureException: () => mv,
  captureFeedback: () => Y_r,
  captureMessage: () => Jxe,
  captureSession: () => w4t,
  chromeStackLineParser: () => oFc,
  consoleLoggingIntegration: () => X_r,
  contextLinesIntegration: () => WuE,
  createConsolaReporter: () => R2o,
  createTransport: () => epn,
  createUserFeedbackEnvelope: () => FcE,
  dedupeIntegration: () => I4t,
  defaultRequestInstrumentationOptions: () => uFc,
  defaultStackParser: () => aub,
  endSession: () => TJn,
  eventFiltersIntegration: () => ipn,
  eventFromException: () => acb,
  eventFromMessage: () => lcb,
  eventLoopBlockIntegration: () => XdE,
  exceptionFromError: () => fqs,
  extraErrorDataIntegration: () => F_r,
  featureFlagsIntegration: () => W_r,
  forceLoad: () => yuE,
  functionToStringIntegration: () => E4t,
  getActiveSpan: () => HN,
  getClient: () => lh,
  getCurrentScope: () => qb,
  getDefaultIntegrations: () => lub,
  getGlobalScope: () => Zge,
  getIsolationScope: () => sM,
  getRootSpan: () => $N,
  getSpanDescendants: () => g4t,
  getTraceData: () => T4t,
  globalHandlersIntegration: () => fcb,
  graphqlClientIntegration: () => QuE,
  httpClientIntegration: () => AuE,
  httpContextIntegration: () => ycb,
  inboundFiltersIntegration: () => rpn,
  init: () => cub,
  instrumentOutgoingRequests: () => Lcb,
  instrumentSupabaseClient: () => MJn,
  isEnabled: () => y_r,
  isInitialized: () => SRo,
  lastEventId: () => CJn,
  linkedErrorsIntegration: () => aFc,
  logger: () => rcb,
  makeRendererTransport: () => oub,
  moduleMetadataIntegration: () => D_r,
  onLoad: () => SuE,
  parameterize: () => A_r,
  registerWebWorker: () => VdE,
  reportPageLoaded: () => gdE,
  reportingObserverIntegration: () => EuE,
  scopeToMainIntegration: () => sub,
  setActiveSpanInBrowser: () => vdE,
  setContext: () => b_r,
  setCurrentClient: () => w_r,
  setExtra: () => gRo,
  setExtras: () => fRo,
  setTag: () => wJn,
  setTags: () => vRo,
  setUser: () => _Ro,
  showReportDialog: () => kuE,
  spanToJSON: () => zb,
  spanToTraceHeader: () => r_r,
  spotlightBrowserIntegration: () => Scb,
  startBrowserTracingNavigationSpan: () => Ucb,
  startBrowserTracingPageLoadSpan: () => Bcb,
  startSession: () => k4t,
  supabaseIntegration: () => j_r,
  thirdPartyErrorFilterIntegration: () => H_r,
  updateSpanName: () => BAo,
  webWorkerIntegration: () => qdE,
  withIsolationScope: () => qhn,
  withScope: () => f8,
  zodErrorsIntegration: () => $_r
}), E();
var rcb = {};
fa(rcb, {
  debug: () => ocE,
  error: () => ccE,
  fatal: () => ucE,
  fmt: () => R_r,
  info: () => acE,
  trace: () => scE,
  warn: () => lcE
}), E(), vh(), E(), vh(), E();
function ncE(t) {
  return {
    createUrl: e => `${t}://${e}/sentry_key`,
    urlMatches: function (e, n) {
      return e.startsWith(this.createUrl(n));
    },
    createKey: e => `${t}.${e}`,
    namespace: t
  };
}
var icE = "sentry-electron-renderer-id";
function rcE(t) {
  const e = ncE(t);
  if (window.__SENTRY_IPC__?.[e.namespace]) return window.__SENTRY_IPC__[e.namespace];
  {
    so.log("IPC was not configured in preload script, falling back to custom protocol and fetch");
    const n = window.__SENTRY_RENDERER_ID__ = rM(),
      i = {
        [icE]: n
      };
    return {
      sendRendererStart: () => {
        fetch(e.createUrl("start"), {
          method: "POST",
          body: "",
          headers: i
        }).catch(() => {
          console.error(`Sentry SDK failed to establish connection with the Electron main process.
  - Ensure you have initialized the SDK in the main process
  - If your renderers use custom sessions, be sure to set 'getSessions' in the main process options
  - If you are bundling your main process code and using Electron < v5, you'll need to manually configure a preload script`);
        });
      },
      sendScope: r => {
        fetch(e.createUrl("scope"), {
          method: "POST",
          body: r,
          headers: i
        }).catch(() => {});
      },
      sendEnvelope: r => {
        fetch(e.createUrl("envelope"), {
          method: "POST",
          body: r,
          headers: i
        }).catch(() => {});
      },
      sendStatus: r => {
        fetch(e.createUrl("status"), {
          method: "POST",
          body: JSON.stringify({
            status: r
          }),
          headers: i
        }).catch(() => {});
      },
      sendStructuredLog: r => {
        fetch(e.createUrl("structured-log"), {
          method: "POST",
          body: JSON.stringify(r),
          headers: i
        }).catch(() => {});
      }
    };
  }
}
var pqs;
function mqs(t = lh()) {
  if (!t) throw new Error("Could not find client, make sure to call Sentry.init before getIPC");
  pqs || (pqs = new WeakMap());
  const e = pqs.get(t);
  if (e) return e;
  const n = t.getOptions().ipcNamespace,
    i = rcE(n);
  return pqs.set(t, i), i.sendRendererStart(), i;
}
vh();
function R8n(t, e, n, i) {
  const r = lh();
  Jhn({
    level: t,
    message: e,
    attributes: n,
    severityNumber: i
  }, qb(), (s, o) => mqs(r).sendStructuredLog(o));
}
function scE(t, e) {
  R8n("trace", t, e);
}
function ocE(t, e) {
  R8n("debug", t, e);
}
function acE(t, e) {
  R8n("info", t, e);
}
function lcE(t, e) {
  R8n("warn", t, e);
}
function ccE(t, e) {
  R8n("error", t, e);
}
function ucE(t, e) {
  R8n("fatal", t, e);
}
E(), E(), vh(), vh(), E(), vh();
var jw = t_,
  eFc = 0;
function scb() {
  return eFc > 0;
}
function dcE() {
  eFc++, setTimeout(() => {
    eFc--;
  });
}
function P8n(t, e = {}) {
  function n(r) {
    return typeof r == "function";
  }
  if (!n(t)) return t;
  try {
    const r = t.__sentry_wrapped__;
    if (r) return typeof r == "function" ? r : t;
    if ($hn(t)) return t;
  } catch {
    return t;
  }
  const i = function (...r) {
    try {
      const s = r.map(o => P8n(o, e));
      return t.apply(this, s);
    } catch (s) {
      throw dcE(), f8(o => {
        o.addEventProcessor(a => (e.mechanism && (I_t(a, void 0, void 0), nZ(a, e.mechanism)), a.extra = {
          ...a.extra,
          arguments: r
        }, a)), mv(s);
      }), s;
    }
  };
  try {
    for (const r in t) Object.prototype.hasOwnProperty.call(t, r) && (i[r] = t[r]);
  } catch {}
  Kvr(i, t), tZ(t, "__sentry_wrapped__", i);
  try {
    Object.getOwnPropertyDescriptor(i, "name").configurable && Object.defineProperty(i, "name", {
      get() {
        return t.name;
      }
    });
  } catch {}
  return i;
}
function tFc() {
  const t = fke(),
    {
      referrer: e
    } = jw.document || {},
    {
      userAgent: n
    } = jw.navigator || {},
    i = {
      ...(e && {
        Referer: e
      }),
      ...(n && {
        "User-Agent": n
      })
    };
  return {
    url: t,
    headers: i
  };
}
E(), vh(), E(), vh();
function fqs(t, e) {
  const n = iFc(t, e),
    i = {
      type: gcE(e),
      value: vcE(e)
    };
  return n.length && (i.stacktrace = {
    frames: n
  }), i.type === void 0 && i.value === "" && (i.value = "Unrecoverable error caught"), i;
}
function hcE(t, e, n, i) {
  const s = lh()?.getOptions().normalizeDepth,
    o = ycE(e),
    a = {
      __serialized__: vJn(e, s)
    };
  if (o) return {
    exception: {
      values: [fqs(t, o)]
    },
    extra: a
  };
  const l = {
    exception: {
      values: [{
        type: C_t(e) ? e.constructor.name : i ? "UnhandledRejection" : "Error",
        value: _cE(e, {
          isUnhandledRejection: i
        })
      }]
    },
    extra: a
  };
  if (n) {
    const c = iFc(t, n);
    c.length && (l.exception.values[0].stacktrace = {
      frames: c
    });
  }
  return l;
}
function nFc(t, e) {
  return {
    exception: {
      values: [fqs(t, e)]
    }
  };
}
function iFc(t, e) {
  const n = e.stacktrace || e.stack || "",
    i = mcE(e),
    r = fcE(e);
  try {
    return t(n, i, r);
  } catch {}
  return [];
}
var pcE = /Minified React error #\d+;/i;
function mcE(t) {
  return t && pcE.test(t.message) ? 1 : 0;
}
function fcE(t) {
  return typeof t.framesToPop == "number" ? t.framesToPop : 0;
}
function ocb(t) {
  return typeof WebAssembly < "u" && typeof WebAssembly.Exception < "u" ? t instanceof WebAssembly.Exception : !1;
}
function gcE(t) {
  const e = t?.name;
  return !e && ocb(t) ? t.message && Array.isArray(t.message) && t.message.length == 2 ? t.message[0] : "WebAssembly.Exception" : e;
}
function vcE(t) {
  const e = t?.message;
  return ocb(t) ? Array.isArray(t.message) && t.message.length == 2 ? t.message[1] : "wasm exception" : e ? e.error && typeof e.error.message == "string" ? e.error.message : e : "No error message";
}
function acb(t, e, n, i) {
  const r = n?.syntheticException || void 0,
    s = gqs(t, e, r, i);
  return nZ(s), s.level = "error", n?.event_id && (s.event_id = n.event_id), jet(s);
}
function lcb(t, e, n = "info", i, r) {
  const s = i?.syntheticException || void 0,
    o = rFc(t, e, s, r);
  return o.level = n, i?.event_id && (o.event_id = i.event_id), jet(o);
}
function gqs(t, e, n, i, r) {
  let s;
  if (jhn(e) && e.error) return nFc(t, e.error);
  if (tJn(e) || uAo(e)) {
    const o = e;
    if ("stack" in e) s = nFc(t, e);else {
      const a = o.name || (tJn(o) ? "DOMError" : "DOMException"),
        l = o.message ? `${a}: ${o.message}` : a;
      s = rFc(t, l, n, i), I_t(s, l);
    }
    return "code" in o && (s.tags = {
      ...s.tags,
      "DOMException.code": `${o.code}`
    }), s;
  }
  return IOe(e) ? nFc(t, e) : Ase(e) || C_t(e) ? (s = hcE(t, e, n, r), nZ(s, {
    synthetic: !0
  }), s) : (s = rFc(t, e, n, i), I_t(s, `${e}`, void 0), nZ(s, {
    synthetic: !0
  }), s);
}
function rFc(t, e, n, i) {
  const r = {};
  if (i && n) {
    const s = iFc(t, n);
    s.length && (r.exception = {
      values: [{
        value: e,
        stacktrace: {
          frames: s
        }
      }]
    }), nZ(r, {
      synthetic: !0
    });
  }
  if (u4t(e)) {
    const {
      __sentry_template_string__: s,
      __sentry_template_values__: o
    } = e;
    return r.logentry = {
      message: s,
      params: o
    }, r;
  }
  return r.message = e, r;
}
function _cE(t, {
  isUnhandledRejection: e
}) {
  const n = Yvr(t),
    i = e ? "promise rejection" : "exception";
  return jhn(t) ? `Event \`ErrorEvent\` captured as ${i} with message \`${t.message}\`` : C_t(t) ? `Event \`${bcE(t)}\` (type=${t.type}) captured as ${i}` : `Object captured as ${i} with keys: ${n}`;
}
function bcE(t) {
  try {
    const e = Object.getPrototypeOf(t);
    return e ? e.constructor.name : void 0;
  } catch {}
}
function ycE(t) {
  for (const e in t) if (Object.prototype.hasOwnProperty.call(t, e)) {
    const n = t[e];
    if (n instanceof Error) return n;
  }
}
var ccb = class extends AJn {
  constructor(t) {
    const e = ScE(t),
      n = jw.SENTRY_SDK_SOURCE || iPo();
    XRo(e, "browser", ["browser"], n), e._metadata?.sdk && (e._metadata.sdk.settings = {
      infer_ip: e.sendDefaultPii ? "auto" : "never",
      ...e._metadata.sdk.settings
    }), super(e);
    const {
        sendDefaultPii: i,
        sendClientReports: r,
        enableLogs: s,
        _experiments: o,
        enableMetrics: a
      } = this._options,
      l = a ?? o?.enableMetrics ?? !0;
    jw.document && (r || s || l) && jw.document.addEventListener("visibilitychange", () => {
      jw.document.visibilityState === "hidden" && (r && this._flushOutcomes(), s && EJn(this), l && xJn(this));
    }), i && this.on("beforeSendSession", YRo);
  }
  eventFromException(t, e) {
    return acb(this._options.stackParser, t, e, this._options.attachStacktrace);
  }
  eventFromMessage(t, e = "info", n) {
    return lcb(this._options.stackParser, t, e, n, this._options.attachStacktrace);
  }
  _prepareEvent(t, e, n, i) {
    return t.platform = t.platform || "javascript", super._prepareEvent(t, e, n, i);
  }
};
function ScE(t) {
  return {
    release: typeof __SENTRY_RELEASE__ == "string" ? __SENTRY_RELEASE__ : jw.SENTRY_RELEASE?.id,
    sendClientReports: !0,
    parentSpanIsAlwaysRootSpan: !0,
    ...t
  };
}
E(), vh(), oZ();
var kcE = 40;
function wcE(t, e = iei("fetch")) {
  let n = 0,
    i = 0;
  async function r(s) {
    const o = s.body.length;
    n += o, i++;
    const a = {
      body: s.body,
      method: "POST",
      referrerPolicy: "strict-origin",
      headers: t.headers,
      keepalive: n <= 6e4 && i < 15,
      ...t.fetchOptions
    };
    try {
      const l = await e(t.url, a);
      return {
        statusCode: l.status,
        headers: {
          "x-sentry-rate-limits": l.headers.get("X-Sentry-Rate-Limits"),
          "retry-after": l.headers.get("Retry-After")
        }
      };
    } catch (l) {
      throw Uhd("fetch"), l;
    } finally {
      n -= o, i--;
    }
  }
  return epn(t, r, RJn(t.bufferSize || kcE));
}
E(), vh();
var CcE = 30,
  TcE = 50;
function sFc(t, e, n, i) {
  const r = {
    filename: t,
    function: e === "<anonymous>" ? oz : e,
    in_app: !0
  };
  return n !== void 0 && (r.lineno = n), i !== void 0 && (r.colno = i), r;
}
var EcE = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
  IcE = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
  xcE = /\((\S*)(?::(\d+))(?::(\d+))\)/,
  AcE = /at (.+?) ?\(data:(.+?),/,
  RcE = t => {
    const e = t.match(AcE);
    if (e) return {
      filename: `<data:${e[2]}>`,
      function: e[1]
    };
    const n = EcE.exec(t);
    if (n) {
      const [, r, s, o] = n;
      return sFc(r, oz, +s, +o);
    }
    const i = IcE.exec(t);
    if (i) {
      if (i[2] && i[2].indexOf("eval") === 0) {
        const a = xcE.exec(i[2]);
        a && (i[2] = a[1], i[3] = a[2], i[4] = a[3]);
      }
      const [s, o] = ucb(i[1] || oz, i[2]);
      return sFc(o, s, i[3] ? +i[3] : void 0, i[4] ? +i[4] : void 0);
    }
  },
  oFc = [CcE, RcE],
  PcE = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
  McE = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
  DcE = t => {
    const e = PcE.exec(t);
    if (e) {
      if (e[3] && e[3].indexOf(" > eval") > -1) {
        const s = McE.exec(e[3]);
        s && (e[1] = e[1] || "eval", e[3] = s[1], e[4] = s[2], e[5] = "");
      }
      let i = e[3],
        r = e[1] || oz;
      return [r, i] = ucb(r, i), sFc(i, r, e[4] ? +e[4] : void 0, e[5] ? +e[5] : void 0);
    }
  },
  NcE = [TcE, DcE],
  LcE = [oFc, NcE],
  OcE = Bvr(...LcE),
  ucb = (t, e) => {
    const n = t.indexOf("safari-extension") !== -1,
      i = t.indexOf("safari-web-extension") !== -1;
    return n || i ? [t.indexOf("@") !== -1 ? t.split("@")[0] : oz, n ? `safari-extension:${e}` : `safari-web-extension:${e}`] : [t, e];
  };
E(), vh();
function FcE(t, {
  metadata: e,
  tunnel: n,
  dsn: i
}) {
  const r = {
      event_id: t.event_id,
      sent_at: new Date().toISOString(),
      ...(e?.sdk && {
        sdk: {
          name: e.sdk.name,
          version: e.sdk.version
        }
      }),
      ...(!!n && !!i && {
        dsn: bke(i)
      })
    },
    s = BcE(t);
  return Tde(r, [s]);
}
function BcE(t) {
  return [{
    type: "user_report"
  }, t];
}
E(), vh(), E(), vh(), oZ(), E();
var h_ = !1,
  M8n = 1024,
  UcE = "Breadcrumbs",
  jcE = (t = {}) => {
    const e = {
      console: !0,
      dom: !0,
      fetch: !0,
      history: !0,
      sentry: !0,
      xhr: !0,
      ...t
    };
    return {
      name: UcE,
      setup(n) {
        e.console && spn(GcE(n)), e.dom && kPo(HcE(n, e.dom)), e.xhr && ypn(qcE(n)), e.fetch && L4t(zcE(n)), e.history && j4t(VcE(n)), e.sentry && n.on("beforeSendEvent", $cE(n));
      }
    };
  },
  dcb = jcE;
function $cE(t) {
  return function (n) {
    lh() === t && Tj({
      category: `sentry.${n.type === "transaction" ? "transaction" : "event"}`,
      event_id: n.event_id,
      level: n.level,
      message: Bet(n)
    }, {
      event: n
    });
  };
}
function HcE(t, e) {
  return function (i) {
    if (lh() !== t) return;
    let r,
      s,
      o = typeof e == "object" ? e.serializeAttribute : void 0,
      a = typeof e == "object" && typeof e.maxStringLength == "number" ? e.maxStringLength : void 0;
    a && a > M8n && (h_ && so.warn(`\`dom.maxStringLength\` cannot exceed ${M8n}, but a value of ${a} was configured. Sentry will use ${M8n} instead.`), a = M8n), typeof o == "string" && (o = [o]);
    try {
      const c = i.event,
        u = KcE(c) ? c.target : c;
      r = Rse(u, {
        keyAttrs: o,
        maxStringLength: a
      }), s = zvr(u);
    } catch {
      r = "<unknown>";
    }
    if (r.length === 0) return;
    const l = {
      category: `ui.${i.name}`,
      message: r
    };
    s && (l.data = {
      "ui.component_name": s
    }), Tj(l, {
      event: i.event,
      name: i.name,
      global: i.global
    });
  };
}
var WcE = 5e3;
function GcE(t) {
  let e,
    n,
    i,
    r = 0;
  return function (o) {
    if (lh() !== t) return;
    const a = Date.now(),
      l = e;
    if (i && l && a - r < WcE && o.level === n && o.args.length === l.length && o.args.every((d, h) => typeof d == "string" && d === l[h]) && sM().getLastBreadcrumb()?.data === i) {
      r = a;
      const d = i.repeat;
      i.repeat = (typeof d == "number" ? d : 1) + 1;
      return;
    }
    e = o.args, n = o.level, r = a, i = void 0;
    const c = o.args.map(d => typeof d == "string" && d.length > M8n ? Hhn(d, M8n) : d),
      u = {
        category: "console",
        data: {
          arguments: o.args,
          logger: "console"
        },
        level: opn(o.level),
        message: E_t(c, " ")
      };
    if (o.level === "assert") if (o.args[0] === !1) u.message = `Assertion failed: ${E_t(c.slice(1), " ") || "console.assert"}`, u.data.arguments = o.args.slice(1);else return;
    i = u.data, Tj(u, {
      input: o.args,
      level: o.level
    });
  };
}
function qcE(t) {
  return function (n) {
    if (lh() !== t) return;
    const {
        startTimestamp: i,
        endTimestamp: r
      } = n,
      s = n.xhr[rve];
    if (!i || !r || !s) return;
    const {
        method: o,
        url: a,
        status_code: l,
        body: c
      } = s,
      u = {
        method: o,
        url: a,
        status_code: l
      },
      d = {
        xhr: n.xhr,
        input: c,
        startTimestamp: i,
        endTimestamp: r
      },
      h = {
        category: "xhr",
        data: u,
        type: "http",
        level: qJn(l)
      };
    t.emit("beforeOutgoingRequestBreadcrumb", h, d), Tj(h, d);
  };
}
function zcE(t) {
  return function (n) {
    if (lh() !== t) return;
    const {
      startTimestamp: i,
      endTimestamp: r
    } = n;
    if (!r || n.fetchData.url.match(/sentry_key/) && n.fetchData.method === "POST") return;
    const s = {
      method: n.fetchData.method,
      url: n.fetchData.url
    };
    if (n.error) {
      const o = n.fetchData,
        a = {
          data: n.error,
          input: n.args,
          startTimestamp: i,
          endTimestamp: r
        },
        l = {
          category: "fetch",
          data: o,
          level: "error",
          type: "http"
        };
      t.emit("beforeOutgoingRequestBreadcrumb", l, a), Tj(l, a);
    } else {
      const o = n.response,
        a = {
          ...n.fetchData,
          status_code: o?.status
        };
      s.request_body_size = n.fetchData.request_body_size, s.response_body_size = n.fetchData.response_body_size, s.status_code = o?.status;
      const l = {
          input: n.args,
          response: o,
          startTimestamp: i,
          endTimestamp: r
        },
        c = {
          category: "fetch",
          data: a,
          type: "http",
          level: qJn(a.status_code)
        };
      t.emit("beforeOutgoingRequestBreadcrumb", c, l), Tj(c, l);
    }
  };
}
function VcE(t) {
  return function (n) {
    if (lh() !== t) return;
    let i = n.from,
      r = n.to;
    const s = Jge(jw.location.href);
    let o = i ? Jge(i) : void 0;
    const a = Jge(r);
    o?.path || (o = s), s.protocol === a.protocol && s.host === a.host && (r = a.relative), s.protocol === o.protocol && s.host === o.host && (i = o.relative), Tj({
      category: "navigation",
      data: {
        from: i,
        to: r
      }
    });
  };
}
function KcE(t) {
  return !!t && !!t.target;
}
E(), vh();
var YcE = ["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "BroadcastChannel", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "SharedWorker", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload"],
  XcE = "BrowserApiErrors",
  QcE = (t = {}) => {
    const e = {
      XMLHttpRequest: !0,
      eventTarget: !0,
      requestAnimationFrame: !0,
      setInterval: !0,
      setTimeout: !0,
      unregisterOriginalCallbacks: !1,
      ...t
    };
    return {
      name: XcE,
      setupOnce() {
        e.setTimeout && cD(jw, "setTimeout", pcb), e.setInterval && cD(jw, "setInterval", pcb), e.requestAnimationFrame && cD(jw, "requestAnimationFrame", ZcE), e.XMLHttpRequest && "XMLHttpRequest" in jw && cD(XMLHttpRequest.prototype, "send", JcE);
        const n = e.eventTarget;
        n && (Array.isArray(n) ? n : YcE).forEach(r => euE(r, e));
      }
    };
  },
  hcb = QcE;
function pcb(t) {
  return function (...e) {
    const n = e[0];
    return e[0] = P8n(n, {
      mechanism: {
        handled: !1,
        type: `auto.browser.browserapierrors.${xse(t)}`
      }
    }), t.apply(this, e);
  };
}
function ZcE(t) {
  return function (e) {
    return t.apply(this, [P8n(e, {
      mechanism: {
        data: {
          handler: xse(t)
        },
        handled: !1,
        type: "auto.browser.browserapierrors.requestAnimationFrame"
      }
    })]);
  };
}
function JcE(t) {
  return function (...e) {
    const n = this;
    return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach(r => {
      r in n && typeof n[r] == "function" && cD(n, r, function (s) {
        const o = {
            mechanism: {
              data: {
                handler: xse(s)
              },
              handled: !1,
              type: `auto.browser.browserapierrors.xhr.${r}`
            }
          },
          a = $hn(s);
        return a && (o.mechanism.data.handler = xse(a)), P8n(s, o);
      });
    }), t.apply(this, e);
  };
}
function euE(t, e) {
  const i = jw[t]?.prototype;
  i?.hasOwnProperty?.("addEventListener") && (cD(i, "addEventListener", function (r) {
    return function (s, o, a) {
      try {
        tuE(o) && (o.handleEvent = P8n(o.handleEvent, {
          mechanism: {
            data: {
              handler: xse(o),
              target: t
            },
            handled: !1,
            type: "auto.browser.browserapierrors.handleEvent"
          }
        }));
      } catch {}
      return e.unregisterOriginalCallbacks && nuE(this, s, o), r.apply(this, [s, P8n(o, {
        mechanism: {
          data: {
            handler: xse(o),
            target: t
          },
          handled: !1,
          type: "auto.browser.browserapierrors.addEventListener"
        }
      }), a]);
    };
  }), cD(i, "removeEventListener", function (r) {
    return function (s, o, a) {
      try {
        const l = o.__sentry_wrapped__;
        l && r.call(this, s, l, a);
      } catch {}
      return r.call(this, s, o, a);
    };
  }));
}
function tuE(t) {
  return typeof t.handleEvent == "function";
}
function nuE(t, e, n) {
  t && typeof t == "object" && "removeEventListener" in t && typeof t.removeEventListener == "function" && t.removeEventListener(e, n);
}
E(), vh(), oZ();
var mcb = () => ({
  name: "BrowserSession",
  setupOnce() {
    if (typeof jw.document > "u") {
      h_ && so.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
      return;
    }
    k4t({
      ignoreDuration: !0
    }), w4t(), j4t(({
      from: t,
      to: e
    }) => {
      t !== void 0 && t !== e && (k4t({
        ignoreDuration: !0
      }), w4t());
    });
  }
});
E(), vh();
var iuE = "GlobalHandlers",
  ruE = (t = {}) => {
    const e = {
      onerror: !0,
      onunhandledrejection: !0,
      ...t
    };
    return {
      name: iuE,
      setupOnce() {
        Error.stackTraceLimit = Math.max(Error.stackTraceLimit ?? 0, 50);
      },
      setup(n) {
        e.onerror && (suE(n), _cb("onerror")), e.onunhandledrejection && (ouE(n), _cb("onunhandledrejection"));
      }
    };
  },
  fcb = ruE;
function suE(t) {
  Hvr(e => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = bcb();
    if (lh() !== t || scb()) return;
    const {
        msg: r,
        url: s,
        line: o,
        column: a,
        error: l
      } = e,
      c = auE(gqs(n, l || r, void 0, i, !1), s, o, a);
    c.level = "error", kke(c, {
      originalException: l,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onerror"
      }
    });
  });
}
function ouE(t) {
  Gvr(e => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = bcb();
    if (lh() !== t || scb()) return;
    const r = gcb(e),
      s = mke(r) ? vcb(r) : gqs(n, r, void 0, i, !0);
    s.level = "error", kke(s, {
      originalException: r,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onunhandledrejection"
      }
    });
  });
}
function gcb(t) {
  if (mke(t)) return t;
  try {
    if ("reason" in t) return t.reason;
    if ("detail" in t && "reason" in t.detail) return t.detail.reason;
  } catch {}
  return t;
}
function vcb(t) {
  return {
    exception: {
      values: [{
        type: "UnhandledRejection",
        value: `Non-Error promise rejection captured with value: ${String(t)}`
      }]
    }
  };
}
function auE(t, e, n, i) {
  const r = t.exception = t.exception || {},
    s = r.values = r.values || [],
    o = s[0] = s[0] || {},
    a = o.stacktrace = o.stacktrace || {},
    l = a.frames = a.frames || [],
    c = i,
    u = n,
    d = luE(e) ?? fke();
  return l.length === 0 && l.push({
    colno: c,
    filename: d,
    function: oz,
    in_app: !0,
    lineno: u
  }), t;
}
function _cb(t) {
  h_ && so.log(`Global Handler attached: ${t}`);
}
function bcb() {
  return lh()?.getOptions() || {
    stackParser: () => [],
    attachStacktrace: !1
  };
}