var hJl,
  Lwv = L({
    "client.js"() {
      E(), vh(), a4i(), qX(), hJl = class extends AJn {
        constructor(t) {
          const e = Qxw(t),
            n = uS.SENTRY_SDK_SOURCE || iPo();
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
          uS.document && (r || s || l) && uS.document.addEventListener("visibilitychange", () => {
            uS.document.visibilityState === "hidden" && (r && this._flushOutcomes(), s && EJn(this), l && xJn(this));
          }), i && this.on("beforeSendSession", YRo);
        }
        eventFromException(t, e) {
          return Mwv(this._options.stackParser, t, e, this._options.attachStacktrace);
        }
        eventFromMessage(t, e = "info", n) {
          return Dwv(this._options.stackParser, t, e, n, this._options.attachStacktrace);
        }
        _prepareEvent(t, e, n, i) {
          return t.platform = t.platform || "javascript", super._prepareEvent(t, e, n, i);
        }
      };
    }
  });
function pJl(t, e = iei("fetch")) {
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
  return epn(t, r, RJn(t.bufferSize || Owv));
}
var Owv,
  mJl = L({
    "fetch.js"() {
      E(), vh(), oZ(), Owv = 40;
    }
  });
function ZOn(t, e, n, i) {
  const r = {
    filename: t,
    function: e === "<anonymous>" ? oz : e,
    in_app: !0
  };
  return n !== void 0 && (r.lineno = n), i !== void 0 && (r.colno = i), r;
}
var Fwv,
  Bwv,
  Uwv,
  jwv,
  $wv,
  Hwv,
  Wwv,
  Gwv,
  qwv,
  zwv,
  fJl,
  Vwv,
  Kwv,
  Ywv,
  gJl,
  Xwv,
  Qwv,
  Zwv,
  Jwv,
  eCv,
  tCv,
  nCv,
  iCv,
  rCv,
  vJl,
  _Jl,
  bJl,
  sCv = L({
    "stack-parsers.js"() {
      E(), vh(), Fwv = 10, Bwv = 20, Uwv = 30, jwv = 40, $wv = 50, Hwv = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, Wwv = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, Gwv = /\((\S*)(?::(\d+))(?::(\d+))\)/, qwv = /at (.+?) ?\(data:(.+?),/, zwv = t => {
        const e = t.match(qwv);
        if (e) return {
          filename: `<data:${e[2]}>`,
          function: e[1]
        };
        const n = Hwv.exec(t);
        if (n) {
          const [, r, s, o] = n;
          return ZOn(r, oz, +s, +o);
        }
        const i = Wwv.exec(t);
        if (i) {
          if (i[2] && i[2].indexOf("eval") === 0) {
            const a = Gwv.exec(i[2]);
            a && (i[2] = a[1], i[3] = a[2], i[4] = a[3]);
          }
          const [s, o] = bJl(i[1] || oz, i[2]);
          return ZOn(o, s, i[3] ? +i[3] : void 0, i[4] ? +i[4] : void 0);
        }
      }, fJl = [Uwv, zwv], Vwv = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, Kwv = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, Ywv = t => {
        const e = Vwv.exec(t);
        if (e) {
          if (e[3] && e[3].indexOf(" > eval") > -1) {
            const s = Kwv.exec(e[3]);
            s && (e[1] = e[1] || "eval", e[3] = s[1], e[4] = s[2], e[5] = "");
          }
          let i = e[3],
            r = e[1] || oz;
          return [r, i] = bJl(r, i), ZOn(i, r, e[4] ? +e[4] : void 0, e[5] ? +e[5] : void 0);
        }
      }, gJl = [$wv, Ywv], Xwv = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:[-a-z]+):.*?):(\d+)(?::(\d+))?\)?\s*$/i, Qwv = t => {
        const e = Xwv.exec(t);
        return e ? ZOn(e[2], e[1] || oz, +e[3], e[4] ? +e[4] : void 0) : void 0;
      }, Zwv = [jwv, Qwv], Jwv = / line (\d+).*script (?:in )?(\S+)(?:: in function (\S+))?$/i, eCv = t => {
        const e = Jwv.exec(t);
        return e ? ZOn(e[2], e[3] || oz, +e[1]) : void 0;
      }, tCv = [Fwv, eCv], nCv = / line (\d+), column (\d+)\s*(?:in (?:<anonymous function: ([^>]+)>|([^)]+))\(.*\))? in (.*):\s*$/i, iCv = t => {
        const e = nCv.exec(t);
        return e ? ZOn(e[5], e[3] || e[4] || oz, +e[1], +e[2]) : void 0;
      }, rCv = [Bwv, iCv], vJl = [fJl, gJl], _Jl = Bvr(...vJl), bJl = (t, e) => {
        const n = t.indexOf("safari-extension") !== -1,
          i = t.indexOf("safari-web-extension") !== -1;
        return n || i ? [t.indexOf("@") !== -1 ? t.split("@")[0] : oz, n ? `safari-extension:${e}` : `safari-web-extension:${e}`] : [t, e];
      };
    }
  });
function Zxw(t, {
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
    s = Jxw(t);
  return Tde(r, [s]);
}
function Jxw(t) {
  return [{
    type: "user_report"
  }, t];
}
var eAw = L({
    "userfeedback.js"() {
      E(), vh();
    }
  }),
  Bv,
  hce = L({
    "debug-build.js"() {
      E(), Bv = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__;
    }
  });
function tAw(t) {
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
function nAw(t, e) {
  return function (i) {
    if (lh() !== t) return;
    let r,
      s,
      o = typeof e == "object" ? e.serializeAttribute : void 0,
      a = typeof e == "object" && typeof e.maxStringLength == "number" ? e.maxStringLength : void 0;
    a && a > l4i && (Bv && so.warn(`\`dom.maxStringLength\` cannot exceed ${l4i}, but a value of ${a} was configured. Sentry will use ${l4i} instead.`), a = l4i), typeof o == "string" && (o = [o]);
    try {
      const c = i.event,
        u = aAw(c) ? c.target : c;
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
function iAw(t) {
  return function (n) {
    if (lh() !== t) return;
    const i = {
      category: "console",
      data: {
        arguments: n.args,
        logger: "console"
      },
      level: opn(n.level),
      message: E_t(n.args, " ")
    };
    if (n.level === "assert") if (n.args[0] === !1) i.message = `Assertion failed: ${E_t(n.args.slice(1), " ") || "console.assert"}`, i.data.arguments = n.args.slice(1);else return;
    Tj(i, {
      input: n.args,
      level: n.level
    });
  };
}
function rAw(t) {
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
function sAw(t) {
  return function (n) {
    if (lh() !== t) return;
    const {
      startTimestamp: i,
      endTimestamp: r
    } = n;
    if (r && !(n.fetchData.url.match(/sentry_key/) && n.fetchData.method === "POST")) if (n.fetchData.method, n.fetchData.url, n.error) {
      const s = n.fetchData,
        o = {
          data: n.error,
          input: n.args,
          startTimestamp: i,
          endTimestamp: r
        },
        a = {
          category: "fetch",
          data: s,
          level: "error",
          type: "http"
        };
      t.emit("beforeOutgoingRequestBreadcrumb", a, o), Tj(a, o);
    } else {
      const s = n.response,
        o = {
          ...n.fetchData,
          status_code: s?.status
        };
      n.fetchData.request_body_size, n.fetchData.response_body_size, s?.status;
      const a = {
          input: n.args,
          response: s,
          startTimestamp: i,
          endTimestamp: r
        },
        l = {
          category: "fetch",
          data: o,
          type: "http",
          level: qJn(o.status_code)
        };
      t.emit("beforeOutgoingRequestBreadcrumb", l, a), Tj(l, a);
    }
  };
}
function oAw(t) {
  return function (n) {
    if (lh() !== t) return;
    let i = n.from,
      r = n.to;
    const s = Jge(uS.location.href);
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
function aAw(t) {
  return !!t && !!t.target;
}
var l4i,
  oCv,
  aCv,
  yJl,
  lCv = L({
    "breadcrumbs.js"() {
      E(), vh(), oZ(), hce(), qX(), l4i = 1024, oCv = "Breadcrumbs", aCv = (t = {}) => {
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
          name: oCv,
          setup(n) {
            e.console && spn(iAw(n)), e.dom && kPo(nAw(n, e.dom)), e.xhr && ypn(rAw(n)), e.fetch && L4t(sAw(n)), e.history && j4t(oAw(n)), e.sentry && n.on("beforeSendEvent", tAw(n));
          }
        };
      }, yJl = aCv;
    }
  });
function cCv(t) {
  return function (...e) {
    const n = e[0];
    return e[0] = QOn(n, {
      mechanism: {
        handled: !1,
        type: `auto.browser.browserapierrors.${xse(t)}`
      }
    }), t.apply(this, e);
  };
}
function lAw(t) {
  return function (e) {
    return t.apply(this, [QOn(e, {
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
function cAw(t) {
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
        return a && (o.mechanism.data.handler = xse(a)), QOn(s, o);
      });
    }), t.apply(this, e);
  };
}
function uAw(t, e) {
  const i = uS[t]?.prototype;
  i?.hasOwnProperty?.("addEventListener") && (cD(i, "addEventListener", function (r) {
    return function (s, o, a) {
      try {
        dAw(o) && (o.handleEvent = QOn(o.handleEvent, {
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
      return e.unregisterOriginalCallbacks && hAw(this, s, o), r.apply(this, [s, QOn(o, {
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
function dAw(t) {
  return typeof t.handleEvent == "function";
}
function hAw(t, e, n) {
  t && typeof t == "object" && "removeEventListener" in t && typeof t.removeEventListener == "function" && t.removeEventListener(e, n);
}
var uCv,
  dCv,
  hCv,
  SJl,
  pCv = L({
    "browserapierrors.js"() {
      E(), vh(), qX(), uCv = ["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "BroadcastChannel", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "SharedWorker", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload"], dCv = "BrowserApiErrors", hCv = (t = {}) => {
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
          name: dCv,
          setupOnce() {
            e.setTimeout && cD(uS, "setTimeout", cCv), e.setInterval && cD(uS, "setInterval", cCv), e.requestAnimationFrame && cD(uS, "requestAnimationFrame", lAw), e.XMLHttpRequest && "XMLHttpRequest" in uS && cD(XMLHttpRequest.prototype, "send", cAw);
            const n = e.eventTarget;
            n && (Array.isArray(n) ? n : uCv).forEach(r => uAw(r, e));
          }
        };
      }, SJl = hCv;
    }
  }),
  kJl,
  mCv = L({
    "browsersession.js"() {
      E(), vh(), oZ(), hce(), qX(), kJl = () => ({
        name: "BrowserSession",
        setupOnce() {
          if (typeof uS.document > "u") {
            Bv && so.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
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
    }
  });
function pAw(t) {
  Hvr(e => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = _Cv();
    if (lh() !== t || Ewv()) return;
    const {
        msg: r,
        url: s,
        line: o,
        column: a,
        error: l
      } = e,
      c = fAw(X2s(n, l || r, void 0, i, !1), s, o, a);
    c.level = "error", kke(c, {
      originalException: l,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onerror"
      }
    });
  });
}
function mAw(t) {
  Gvr(e => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = _Cv();
    if (lh() !== t || Ewv()) return;
    const r = fCv(e),
      s = mke(r) ? gCv(r) : X2s(n, r, void 0, i, !0);
    s.level = "error", kke(s, {
      originalException: r,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onunhandledrejection"
      }
    });
  });
}
function fCv(t) {
  if (mke(t)) return t;
  try {
    if ("reason" in t) return t.reason;
    if ("detail" in t && "reason" in t.detail) return t.detail.reason;
  } catch {}
  return t;
}
function gCv(t) {
  return {
    exception: {
      values: [{
        type: "UnhandledRejection",
        value: `Non-Error promise rejection captured with value: ${String(t)}`
      }]
    }
  };
}
function fAw(t, e, n, i) {
  const r = t.exception = t.exception || {},
    s = r.values = r.values || [],
    o = s[0] = s[0] || {},
    a = o.stacktrace = o.stacktrace || {},
    l = a.frames = a.frames || [],
    c = i,
    u = n,
    d = gAw(e) ?? fke();
  return l.length === 0 && l.push({
    colno: c,
    filename: d,
    function: oz,
    in_app: !0,
    lineno: u
  }), t;
}
function vCv(t) {
  Bv && so.log(`Global Handler attached: ${t}`);
}
function _Cv() {
  return lh()?.getOptions() || {
    stackParser: () => [],
    attachStacktrace: !1
  };
}
function gAw(t) {
  if (!(!Cde(t) || t.length === 0)) {
    if (t.startsWith("data:")) {
      const e = t.match(/^data:([^;]+)/),
        n = e ? e[1] : "text/javascript",
        i = t.includes("base64,");
      return `<data:${n}${i ? ",base64" : ""}>`;
    }
    return t;
  }
}
var bCv,
  yCv,
  wJl,
  CJl = L({
    "globalhandlers.js"() {
      E(), vh(), hce(), a4i(), qX(), bCv = "GlobalHandlers", yCv = (t = {}) => {
        const e = {
          onerror: !0,
          onunhandledrejection: !0,
          ...t
        };
        return {
          name: bCv,
          setupOnce() {
            Error.stackTraceLimit = 50;
          },
          setup(n) {
            e.onerror && (pAw(n), vCv("onerror")), e.onunhandledrejection && (mAw(n), vCv("onunhandledrejection"));
          }
        };
      }, wJl = yCv;
    }
  }),
  TJl,
  SCv = L({
    "httpcontext.js"() {
      E(), vh(), qX(), TJl = () => ({
        name: "HttpContext",
        preprocessEvent(t) {
          if (!uS.navigator && !uS.location && !uS.document) return;
          const e = oJl(),
            n = {
              ...e.headers,
              ...t.request?.headers
            };
          t.request = {
            ...e,
            ...t.request,
            headers: n
          };
        }
      });
    }
  }),
  kCv,
  wCv,
  CCv,
  TCv,
  EJl,
  ECv = L({
    "linkederrors.js"() {
      E(), vh(), a4i(), kCv = "cause", wCv = 5, CCv = "LinkedErrors", TCv = (t = {}) => {
        const e = t.limit || wCv,
          n = t.key || kCv;
        return {
          name: CCv,
          preprocessEvent(i, r, s) {
            const o = s.getOptions();
            M_r(Y2s, o.stackParser, n, e, i, r);
          }
        };
      }, EJl = TCv;
    }
  });
function vAw(t, e) {
  const n = iei("fetch");
  let i = 0;
  t.on("beforeEnvelope", r => {
    if (i > 3) {
      so.warn("[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:", i);
      return;
    }
    n(e, {
      method: "POST",
      body: Yhn(r),
      headers: {
        "Content-Type": "application/x-sentry-envelope"
      },
      mode: "cors"
    }).then(s => {
      s.status >= 200 && s.status < 400 && (i = 0);
    }, s => {
      i++, so.error("Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/", s);
    });
  });
}
function _Aw(t) {
  return !!(t.type === "transaction" && t.spans && t.contexts?.trace && t.contexts.trace.op === "ui.action.click" && t.spans.some(({
    description: e
  }) => e?.includes("#sentry-spotlight")));
}
var ICv,
  xCv,
  ACv,
  bAw = L({
    "spotlight.js"() {
      E(), vh(), oZ(), hce(), ICv = "SpotlightBrowser", xCv = (t = {}) => {
        const e = t.sidecarUrl || "http://localhost:8969/stream";
        return {
          name: ICv,
          setup: () => {
            Bv && so.log("Using Sidecar URL", e);
          },
          processEvent: n => _Aw(n) ? null : n,
          afterAllSetup: n => {
            vAw(n, e);
          }
        };
      }, ACv = xCv;
    }
  });
function yAw() {
  return SAw() ? (Bv && Wje(() => {
    console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
  }), !0) : !1;
}
function SAw() {
  if (typeof uS.window > "u") return !1;
  const t = uS;
  if (t.nw || !(t.chrome || t.browser)?.runtime?.id) return !1;
  const n = fke(),
    i = ["chrome-extension", "moz-extension", "ms-browser-extension", "safari-web-extension"];
  return !(uS === uS.top && i.some(s => n.startsWith(`${s}://`)));
}
var kAw = L({
  "detectBrowserExtension.js"() {
    E(), vh(), hce(), qX();
  }
});
function RCv(t) {
  return [rpn(), E4t(), SJl(), yJl(), wJl(), EJl(), I4t(), TJl(), kJl()];
}
function wAw(t = {}) {
  const e = !t.skipBrowserExtensionCheck && yAw();
  let n = t.defaultIntegrations == null ? RCv() : t.defaultIntegrations;
  const i = {
    ...t,
    enabled: e ? !1 : t.enabled,
    stackParser: rAo(t.stackParser || _Jl),
    integrations: TRo({
      integrations: t.integrations,
      defaultIntegrations: n
    }),
    transport: t.transport || pJl
  };
  return $Ro(hJl, i);
}
function CAw() {}
function TAw(t) {
  t();
}
var EAw = L({
  "sdk.js"() {
    E(), vh(), Lwv(), lCv(), pCv(), mCv(), CJl(), SCv(), ECv(), sCv(), mJl(), kAw();
  }
});
function IAw(t = {}) {
  const e = uS.document,
    n = e?.head || e?.body;
  if (!n) {
    Bv && so.error("[showReportDialog] Global document not defined");
    return;
  }
  const i = qb(),
    s = lh()?.getDsn();
  if (!s) {
    Bv && so.error("[showReportDialog] DSN not configured");
    return;
  }
  const o = {
      ...t,
      user: {
        ...i.getUser(),
        ...t.user
      },
      eventId: t.eventId || CJn()
    },
    a = uS.document.createElement("script");
  a.async = !0, a.crossOrigin = "anonymous", a.src = wRo(s, o);
  const {
    onLoad: l,
    onClose: c
  } = o;
  if (l && (a.onload = l), c) {
    const u = d => {
      if (d.data === "__sentry_reportdialog_closed__") try {
        c();
      } finally {
        uS.removeEventListener("message", u);
      }
    };
    uS.addEventListener("message", u);
  }
  n.appendChild(a);
}
var xAw = L({
    "report-dialog.js"() {
      E(), vh(), hce(), qX();
    }
  }),
  PCv,
  MCv,
  IJl,
  DCv,
  NCv,
  AAw = L({
    "reportingobserver.js"() {
      E(), vh(), PCv = t_, MCv = "ReportingObserver", IJl = new WeakMap(), DCv = (t = {}) => {
        const e = t.types || ["crash", "deprecation", "intervention"];
        function n(i) {
          if (IJl.has(lh())) for (const r of i) f8(s => {
            s.setExtra("url", r.url);
            const o = `ReportingObserver [${r.type}]`;
            let a = "No details available";
            if (r.body) {
              const l = {};
              for (const c in r.body) l[c] = r.body[c];
              if (s.setExtra("body", l), r.type === "crash") {
                const c = r.body;
                a = [c.crashId || "", c.reason || ""].join(" ").trim() || a;
              } else a = r.body.message || a;
            }
            Jxe(`${o}: ${a}`);
          });
        }
        return {
          name: MCv,
          setupOnce() {
            if (!ePo()) return;
            new PCv.ReportingObserver(n, {
              buffered: !0,
              types: e
            }).observe();
          },
          setup(i) {
            IJl.set(i, !0);
          }
        };
      }, NCv = DCv;
    }
  });
function RAw(t, e, n, i, r) {
  if (FCv(t, n.status, n.url)) {
    const s = UAw(e, i);
    let o, a, l, c;
    UCv() && ([o, l] = LCv("Cookie", s), [a, c] = LCv("Set-Cookie", n));
    const u = BCv({
      url: s.url,
      method: s.method,
      status: n.status,
      requestHeaders: o,
      responseHeaders: a,
      requestCookies: l,
      responseCookies: c,
      error: r,
      type: "fetch"
    });
    kke(u);
  }
}
function LCv(t, e) {
  const n = DAw(e.headers);
  let i;
  try {
    const r = n[t] || n[t.toLowerCase()] || void 0;
    r && (i = OCv(r));
  } catch {}
  return [n, i];
}
function PAw(t, e, n, i, r) {
  if (FCv(t, e.status, e.responseURL)) {
    let s, o, a;
    if (UCv()) {
      try {
        const c = e.getResponseHeader("Set-Cookie") || e.getResponseHeader("set-cookie") || void 0;
        c && (o = OCv(c));
      } catch {}
      try {
        a = NAw(e);
      } catch {}
      s = i;
    }
    const l = BCv({
      url: e.responseURL,
      method: n,
      status: e.status,
      requestHeaders: s,
      responseHeaders: a,
      responseCookies: o,
      error: r,
      type: "xhr"
    });
    kke(l);
  }
}
function MAw(t) {
  if (t) {
    const e = t["Content-Length"] || t["content-length"];
    if (e) return parseInt(e, 10);
  }
}
function OCv(t) {
  return t.split("; ").reduce((e, n) => {
    const [i, r] = n.split("=");
    return i && r && (e[i] = r), e;
  }, {});
}
function DAw(t) {
  const e = {};
  return t.forEach((n, i) => {
    e[i] = n;
  }), e;
}
function NAw(t) {
  const e = t.getAllResponseHeaders();
  return e ? e.split(`\r
`).reduce((n, i) => {
    const [r, s] = i.split(": ");
    return r && s && (n[r] = s), n;
  }, {}) : {};
}
function LAw(t, e) {
  return t.some(n => typeof n == "string" ? e.includes(n) : n.test(e));
}
function OAw(t, e) {
  return t.some(n => typeof n == "number" ? n === e : e >= n[0] && e <= n[1]);
}
function FAw(t, e) {
  lbr() && L4t(n => {
    if (lh() !== t) return;
    const {
        response: i,
        args: r,
        error: s,
        virtualError: o
      } = n,
      [a, l] = r;
    i && RAw(e, a, i, l, s || o);
  }, !1);
}
function BAw(t, e) {
  "XMLHttpRequest" in t_ && ypn(n => {
    if (lh() !== t) return;
    const {
        error: i,
        virtualError: r
      } = n,
      s = n.xhr,
      o = s[rve];
    if (!o) return;
    const {
      method: a,
      request_headers: l
    } = o;
    try {
      PAw(e, s, a, l, i || r);
    } catch (c) {
      Bv && so.warn("Error while extracting response event form XHR response", c);
    }
  });
}
function FCv(t, e, n) {
  return OAw(t.failedRequestStatusCodes, e) && LAw(t.failedRequestTargets, n) && !x_r(n, lh());
}
function BCv(t) {
  const e = lh(),
    n = e && t.error && t.error instanceof Error ? t.error.stack : void 0,
    i = n && e ? e.getOptions().stackParser(n, 0, 1) : void 0,
    r = `HTTP Client Error with status code: ${t.status}`,
    s = {
      message: r,
      exception: {
        values: [{
          type: "Error",
          value: r,
          stacktrace: i ? {
            frames: i
          } : void 0
        }]
      },
      request: {
        url: t.url,
        method: t.method,
        headers: t.requestHeaders,
        cookies: t.requestCookies
      },
      contexts: {
        response: {
          status_code: t.status,
          headers: t.responseHeaders,
          cookies: t.responseCookies,
          body_size: MAw(t.responseHeaders)
        }
      }
    };
  return nZ(s, {
    type: `auto.http.client.${t.type}`,
    handled: !1
  }), s;
}
function UAw(t, e) {
  return !e && t instanceof Request || t instanceof Request && t.bodyUsed ? t : new Request(t, e);
}
function UCv() {
  const t = lh();
  return t ? !!t.getOptions().sendDefaultPii : !1;
}
var jCv,
  $Cv,
  HCv,
  jAw = L({
    "httpclient.js"() {
      E(), vh(), oZ(), hce(), jCv = "HttpClient", $Cv = (t = {}) => {
        const e = {
          failedRequestStatusCodes: [[500, 599]],
          failedRequestTargets: [/.*/],
          ...t
        };
        return {
          name: jCv,
          setup(n) {
            FAw(n, e), BAw(n, e);
          }
        };
      }, HCv = $Cv;
    }
  });
function $Aw(t, e) {
  const n = Q2s.document,
    i = Q2s.location && PJn(Q2s.location.href);
  if (!n || !i) return t;
  const r = t.exception?.values;
  if (!r?.length) return t;
  const s = n.documentElement.innerHTML;
  if (!s) return t;
  const o = ["<!DOCTYPE html>", "<html>", ...s.split(`
`), "</html>"];
  return r.forEach(a => {
    const l = a.stacktrace;
    l?.frames && (l.frames = l.frames.map(c => HAw(c, o, i, e)));
  }), t;
}
function HAw(t, e, n, i) {
  return t.filename !== n || !t.lineno || !e.length || gAo(e, t, i), t;
}
var Q2s,
  WCv,
  GCv,
  qCv,
  zCv,
  WAw = L({
    "contextlines.js"() {
      E(), vh(), Q2s = t_, WCv = 7, GCv = "ContextLines", qCv = (t = {}) => {
        const e = t.frameContextLines != null ? t.frameContextLines : WCv;
        return {
          name: GCv,
          processEvent(n) {
            return $Aw(n, e);
          }
        };
      }, zCv = qCv;
    }
  });
function GAw(t, e) {
  t.on("beforeOutgoingRequestSpan", (n, i) => {
    const s = zb(n).data || {};
    if (!(s[Ax] === "http.client")) return;
    const l = s[uJn] || s["http.url"],
      c = s[cJn] || s["http.method"];
    if (!Cde(l) || !Cde(c)) return;
    const {
        endpoints: u
      } = e,
      d = kte(l, u),
      h = KCv(i);
    if (d && h) {
      const p = YCv(h);
      if (p) {
        const f = VCv(p);
        n.updateName(`${c} ${l} (${f})`), n.setAttribute("graphql.document", h);
      }
    }
  });
}
function qAw(t, e) {
  t.on("beforeOutgoingRequestBreadcrumb", (n, i) => {
    const {
      category: r,
      type: s,
      data: o
    } = n;
    if (s === "http" && (r === "fetch" || r === "xhr")) {
      const u = o?.url,
        {
          endpoints: d
        } = e,
        h = kte(u, d),
        p = KCv(i);
      if (h && o && p) {
        const f = YCv(p);
        if (!o.graphql && f) {
          const g = VCv(f);
          o["graphql.document"] = f.query, o["graphql.operation"] = g;
        }
      }
    }
  });
}
function VCv(t) {
  const {
      query: e,
      operationName: n
    } = t,
    {
      operationName: i = n,
      operationType: r
    } = zAw(e);
  return i ? `${r} ${i}` : `${r}`;
}
function KCv(t) {
  const e = "xhr" in t;
  let n;
  if (e) {
    const i = t.xhr[rve];
    n = i && Spn(i.body)[0];
  } else {
    const i = Cbr(t.input);
    n = Spn(i)[0];
  }
  return n;
}
function zAw(t) {
  const e = /^(?:\s*)(query|mutation|subscription)(?:\s*)(\w+)(?:\s*)[{(]/,
    n = /^(?:\s*)(query|mutation|subscription)(?:\s*)[{(]/,
    i = t.match(e);
  if (i) return {
    operationType: i[1],
    operationName: i[2]
  };
  const r = t.match(n);
  return r ? {
    operationType: r[1],
    operationName: void 0
  } : {
    operationType: void 0,
    operationName: void 0
  };
}
function YCv(t) {
  let e;
  try {
    const n = JSON.parse(t);
    !!n.query && (e = n);
  } finally {
    return e;
  }
}
var XCv,
  QCv,
  ZCv,
  VAw = L({
    "graphqlClient.js"() {
      E(), vh(), oZ(), XCv = "GraphQLClient", QCv = t => ({
        name: XCv,
        setup(e) {
          GAw(e, t), qAw(e, t);
        }
      }), ZCv = QCv;
    }
  });
function KAw(t) {
  return t.nodeType === t.ELEMENT_NODE;
}
function c4i(t) {
  return t?.host?.shadowRoot === t;
}
function u4i(t) {
  return Object.prototype.toString.call(t) === "[object ShadowRoot]";
}
function YAw(t) {
  return t.includes(" background-clip: text;") && !t.includes(" -webkit-background-clip: text;") && (t = t.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), t;
}
function XAw(t) {
  const {
    cssText: e
  } = t;
  if (e.split('"').length < 3) return e;
  const n = ["@import", `url(${JSON.stringify(t.href)})`];
  return t.layerName === "" ? n.push("layer") : t.layerName && n.push(`layer(${t.layerName})`), t.supportsText && n.push(`supports(${t.supportsText})`), t.media.length && n.push(t.media.mediaText), n.join(" ") + ";";
}
function Z2s(t) {
  try {
    const e = t.rules || t.cssRules;
    return e ? YAw(Array.from(e, JCv).join("")) : null;
  } catch {
    return null;
  }
}
function QAw(t) {
  let e = "";
  for (let n = 0; n < t.style.length; n++) {
    const i = t.style,
      r = i[n],
      s = i.getPropertyPriority(r);
    e += `${r}:${i.getPropertyValue(r)}${s ? " !important" : ""};`;
  }
  return `${t.selectorText} { ${e} }`;
}
function JCv(t) {
  let e;
  if (JAw(t)) try {
    e = Z2s(t.styleSheet) || XAw(t);
  } catch {} else if (eRw(t)) {
    let n = t.cssText;
    const i = t.selectorText.includes(":"),
      r = typeof t.style.all == "string" && t.style.all;
    if (r && (n = QAw(t)), i && (n = ZAw(n)), i || r) return n;
  }
  return e || t.cssText;
}
function ZAw(t) {
  const e = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
  return t.replace(e, "$1\\$2");
}
function JAw(t) {
  return "styleSheet" in t;
}
function eRw(t) {
  return "selectorText" in t;
}
function tRw() {
  return new eec();
}
function J2s({
  maskInputOptions: t,
  tagName: e,
  type: n
}) {
  return e === "OPTION" && (e = "SELECT"), !!(t[e.toLowerCase()] || n && t[n] || n === "password" || e === "INPUT" && !n && t.text);
}
function d4i({
  isMasked: t,
  element: e,
  value: n,
  maskInputFn: i
}) {
  let r = n || "";
  return t ? (i && (r = i(r, e)), "*".repeat(r.length)) : r;
}
function JOn(t) {
  return t.toLowerCase();
}
function xJl(t) {
  return t.toUpperCase();
}
function nRw(t) {
  const e = t.getContext("2d");
  if (!e) return !0;
  const n = 50;
  for (let i = 0; i < t.width; i += n) for (let r = 0; r < t.height; r += n) {
    const s = e.getImageData,
      o = tec in s ? s[tec] : s;
    if (new Uint32Array(o.call(e, i, r, Math.min(n, t.width - i), Math.min(n, t.height - r)).data.buffer).some(l => l !== 0)) return !1;
  }
  return !0;
}
function AJl(t) {
  const e = t.type;
  return t.hasAttribute("data-rr-is-password") ? "password" : e ? JOn(e) : null;
}
function ePs(t, e, n) {
  return e === "INPUT" && (n === "radio" || n === "checkbox") ? t.getAttribute("value") || "" : t.value;
}
function eTv(t, e) {
  let n;
  try {
    n = new URL(t, e ?? window.location.href);
  } catch {
    return null;
  }
  const i = /\.([0-9a-z]+)(?:$)/i;
  return n.pathname.match(i)?.[1] ?? null;
}
function tTv(t) {
  const e = nec[t];
  if (e) return e;
  const n = window.document;
  let i = window[t];
  if (n && typeof n.createElement == "function") try {
    const r = n.createElement("iframe");
    r.hidden = !0, n.head.appendChild(r);
    const s = r.contentWindow;
    s && s[t] && (i = s[t]), n.head.removeChild(r);
  } catch {}
  return nec[t] = i.bind(window);
}
function RJl(...t) {
  return tTv("setTimeout")(...t);
}
function nTv(...t) {
  return tTv("clearTimeout")(...t);
}
function iTv(t) {
  try {
    return t.contentDocument;
  } catch {}
}
function PJl() {
  return sEv++;
}
function iRw(t) {
  if (t instanceof HTMLFormElement) return "form";
  const e = JOn(t.tagName);
  return oEv.test(e) ? "div" : e;
}
function rRw(t) {
  let e = "";
  return t.indexOf("//") > -1 ? e = t.split("/").slice(0, 3).join("/") : e = t.split("/")[0], e = e.split("?")[0], e;
}
function sRw(t, e) {
  if (!t || e.size === 0) return t;
  try {
    const n = t.split(";"),
      i = [];
    for (let r of n) {
      if (r = r.trim(), !r) continue;
      const s = r.indexOf(":");
      if (s === -1) {
        i.push(r);
        continue;
      }
      const o = r.slice(0, s).trim();
      e.has(o) || i.push(r);
    }
    return i.join("; ") + (i.length > 0 && t.endsWith(";") ? ";" : "");
  } catch (n) {
    return console.warn("Error filtering CSS properties:", n), t;
  }
}
function tPs(t, e) {
  return (t || "").replace(lEv, (n, i, r, s, o, a) => {
    const l = r || o || a,
      c = i || s || "";
    if (!l) return n;
    if (cEv.test(l) || uEv.test(l)) return `url(${c}${l}${c})`;
    if (dEv.test(l)) return `url(${c}${l}${c})`;
    if (l[0] === "/") return `url(${c}${rRw(e) + l}${c})`;
    const u = e.split("/"),
      d = l.split("/");
    u.pop();
    for (const h of d) h !== "." && (h === ".." ? u.pop() : u.push(h));
    return `url(${c}${u.join("/")}${c})`;
  });
}
function oRw(t, e) {
  if (e.trim() === "") return e;
  let n = 0;
  function i(s) {
    let o;
    const a = s.exec(e.substring(n));
    return a ? (o = a[0], n += o.length, o) : "";
  }
  const r = [];
  for (; i(pEv), !(n >= e.length);) {
    let s = i(hEv);
    if (s.slice(-1) === ",") s = e6n(t, s.substring(0, s.length - 1)), r.push(s);else {
      let o = "";
      s = e6n(t, s);
      let a = !1;
      for (;;) {
        const l = e.charAt(n);
        if (l === "") {
          r.push((s + o).trim());
          break;
        } else if (a) l === ")" && (a = !1);else if (l === ",") {
          n += 1, r.push((s + o).trim());
          break;
        } else l === "(" && (a = !0);
        o += l, n += 1;
      }
    }
  }
  return r.join(", ");
}
function e6n(t, e) {
  return !e || e.trim() === "" ? e : nPs(t, e);
}
function aRw(t) {
  return !!(t.tagName === "svg" || t.ownerSVGElement);
}
function nPs(t, e) {
  let n = iec.get(t);
  if (n || (n = t.createElement("a"), iec.set(t, n)), !e) e = "";else if (e.startsWith("blob:") || e.startsWith("data:")) return e;
  return n.setAttribute("href", e), n.href;
}