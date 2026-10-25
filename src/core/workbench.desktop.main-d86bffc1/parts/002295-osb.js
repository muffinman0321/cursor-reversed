function osb(e, t) {
  return function (i) {
    if (Gu() !== e) return;
    let r,
      s,
      o = typeof t == "object" ? t.serializeAttribute : void 0,
      a = typeof t == "object" && typeof t.maxStringLength == "number" ? t.maxStringLength : void 0;
    a && a > d$n && (Eg && Jr.warn(`\`dom.maxStringLength\` cannot exceed ${d$n}, but a value of ${a} was configured. Sentry will use ${d$n} instead.`), a = d$n), typeof o == "string" && (o = [o]);
    try {
      const l = i.event,
        u = dsb(l) ? l.target : l;
      r = cY(u, {
        keyAttrs: o,
        maxStringLength: a
      }), s = a_i(u);
    } catch {
      r = "<unknown>";
    }
    if (r.length === 0) return;
    const c = {
      category: `ui.${i.name}`,
      message: r
    };
    s && (c.data = {
      "ui.component_name": s
    }), v5(c, {
      event: i.event,
      name: i.name,
      global: i.global
    });
  };
}
function asb(e) {
  return function (n) {
    if (Gu() !== e) return;
    const i = {
      category: "console",
      data: {
        arguments: n.args,
        logger: "console"
      },
      level: YOt(n.level),
      message: fKe(n.args, " ")
    };
    if (n.level === "assert") if (n.args[0] === !1) i.message = `Assertion failed: ${fKe(n.args.slice(1), " ") || "console.assert"}`, i.data.arguments = n.args.slice(1);else return;
    v5(i, {
      input: n.args,
      level: n.level
    });
  };
}
function csb(e) {
  return function (n) {
    if (Gu() !== e) return;
    const {
        startTimestamp: i,
        endTimestamp: r
      } = n,
      s = n.xhr[Bre];
    if (!i || !r || !s) return;
    const {
        method: o,
        url: a,
        status_code: c,
        body: l
      } = s,
      u = {
        method: o,
        url: a,
        status_code: c
      },
      h = {
        xhr: n.xhr,
        input: l,
        startTimestamp: i,
        endTimestamp: r
      },
      p = {
        category: "xhr",
        data: u,
        type: "http",
        level: gvn(c)
      };
    e.emit("beforeOutgoingRequestBreadcrumb", p, h), v5(p, h);
  };
}
function lsb(e) {
  return function (n) {
    if (Gu() !== e) return;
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
      e.emit("beforeOutgoingRequestBreadcrumb", a, o), v5(a, o);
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
        c = {
          category: "fetch",
          data: o,
          type: "http",
          level: gvn(o.status_code)
        };
      e.emit("beforeOutgoingRequestBreadcrumb", c, a), v5(c, a);
    }
  };
}
function usb(e) {
  return function (n) {
    if (Gu() !== e) return;
    let i = n.from,
      r = n.to;
    const s = Pre(Q_.location.href);
    let o = i ? Pre(i) : void 0;
    const a = Pre(r);
    o?.path || (o = s), s.protocol === a.protocol && s.host === a.host && (r = a.relative), s.protocol === o.protocol && s.host === o.host && (i = o.relative), v5({
      category: "navigation",
      data: {
        from: i,
        to: r
      }
    });
  };
}
function dsb(e) {
  return !!e && !!e.target;
}
var d$n,
  _wp,
  bwp,
  WWo,
  ywp = W({
    "breadcrumbs.js"() {
      I(), Xu(), MW(), uQ(), IH(), d$n = 1024, _wp = "Breadcrumbs", bwp = (e = {}) => {
        const t = {
          console: !0,
          dom: !0,
          fetch: !0,
          history: !0,
          sentry: !0,
          xhr: !0,
          ...e
        };
        return {
          name: _wp,
          setup(n) {
            t.console && KOt(asb(n)), t.dom && Des(osb(n, t.dom)), t.xhr && lFt(csb(n)), t.fetch && Umt(lsb(n)), t.history && jmt(usb(n)), t.sentry && n.on("beforeSendEvent", ssb(n));
          }
        };
      }, WWo = bwp;
    }
  });
function Swp(e) {
  return function (...t) {
    const n = t[0];
    return t[0] = jZt(n, {
      mechanism: {
        handled: !1,
        type: `auto.browser.browserapierrors.${oY(e)}`
      }
    }), e.apply(this, t);
  };
}
function hsb(e) {
  return function (t) {
    return e.apply(this, [jZt(t, {
      mechanism: {
        data: {
          handler: oY(e)
        },
        handled: !1,
        type: "auto.browser.browserapierrors.requestAnimationFrame"
      }
    })]);
  };
}
function psb(e) {
  return function (...t) {
    const n = this;
    return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach(r => {
      r in n && typeof n[r] == "function" && dA(n, r, function (s) {
        const o = {
            mechanism: {
              data: {
                handler: oY(s)
              },
              handled: !1,
              type: `auto.browser.browserapierrors.xhr.${r}`
            }
          },
          a = ROt(s);
        return a && (o.mechanism.data.handler = oY(a)), jZt(s, o);
      });
    }), e.apply(this, t);
  };
}
function msb(e, t) {
  const i = Q_[e]?.prototype;
  i?.hasOwnProperty?.("addEventListener") && (dA(i, "addEventListener", function (r) {
    return function (s, o, a) {
      try {
        gsb(o) && (o.handleEvent = jZt(o.handleEvent, {
          mechanism: {
            data: {
              handler: oY(o),
              target: e
            },
            handled: !1,
            type: "auto.browser.browserapierrors.handleEvent"
          }
        }));
      } catch {}
      return t.unregisterOriginalCallbacks && fsb(this, s, o), r.apply(this, [s, jZt(o, {
        mechanism: {
          data: {
            handler: oY(o),
            target: e
          },
          handled: !1,
          type: "auto.browser.browserapierrors.addEventListener"
        }
      }), a]);
    };
  }), dA(i, "removeEventListener", function (r) {
    return function (s, o, a) {
      try {
        const c = o.__sentry_wrapped__;
        c && r.call(this, s, c, a);
      } catch {}
      return r.call(this, s, o, a);
    };
  }));
}
function gsb(e) {
  return typeof e.handleEvent == "function";
}
function fsb(e, t, n) {
  e && typeof e == "object" && "removeEventListener" in e && typeof e.removeEventListener == "function" && e.removeEventListener(t, n);
}
var kwp,
  wwp,
  Cwp,
  GWo,
  Twp = W({
    "browserapierrors.js"() {
      I(), Xu(), IH(), kwp = ["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "BroadcastChannel", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "SharedWorker", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload"], wwp = "BrowserApiErrors", Cwp = (e = {}) => {
        const t = {
          XMLHttpRequest: !0,
          eventTarget: !0,
          requestAnimationFrame: !0,
          setInterval: !0,
          setTimeout: !0,
          unregisterOriginalCallbacks: !1,
          ...e
        };
        return {
          name: wwp,
          setupOnce() {
            t.setTimeout && dA(Q_, "setTimeout", Swp), t.setInterval && dA(Q_, "setInterval", Swp), t.requestAnimationFrame && dA(Q_, "requestAnimationFrame", hsb), t.XMLHttpRequest && "XMLHttpRequest" in Q_ && dA(XMLHttpRequest.prototype, "send", psb);
            const n = t.eventTarget;
            n && (Array.isArray(n) ? n : kwp).forEach(r => msb(r, t));
          }
        };
      }, GWo = Cwp;
    }
  }),
  jWo,
  Ewp = W({
    "browsersession.js"() {
      I(), Xu(), MW(), uQ(), IH(), jWo = () => ({
        name: "BrowserSession",
        setupOnce() {
          if (typeof Q_.document > "u") {
            Eg && Jr.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
            return;
          }
          Emt({
            ignoreDuration: !0
          }), Imt(), jmt(({
            from: e,
            to: t
          }) => {
            e !== void 0 && e !== t && (Emt({
              ignoreDuration: !0
            }), Imt());
          });
        }
      });
    }
  });
function vsb(e) {
  i_i(t => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = Rwp();
    if (Gu() !== e || Bkp()) return;
    const {
        msg: r,
        url: s,
        line: o,
        column: a,
        error: c
      } = t,
      l = bsb(Gpr(n, c || r, void 0, i, !1), s, o, a);
    l.level = "error", Zle(l, {
      originalException: c,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onerror"
      }
    });
  });
}
function _sb(e) {
  s_i(t => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = Rwp();
    if (Gu() !== e || Bkp()) return;
    const r = Iwp(t),
      s = Gle(r) ? xwp(r) : Gpr(n, r, void 0, i, !0);
    s.level = "error", Zle(s, {
      originalException: r,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onunhandledrejection"
      }
    });
  });
}
function Iwp(e) {
  if (Gle(e)) return e;
  try {
    if ("reason" in e) return e.reason;
    if ("detail" in e && "reason" in e.detail) return e.detail.reason;
  } catch {}
  return e;
}
function xwp(e) {
  return {
    exception: {
      values: [{
        type: "UnhandledRejection",
        value: `Non-Error promise rejection captured with value: ${String(e)}`
      }]
    }
  };
}
function bsb(e, t, n, i) {
  const r = e.exception = e.exception || {},
    s = r.values = r.values || [],
    o = s[0] = s[0] || {},
    a = o.stacktrace = o.stacktrace || {},
    c = a.frames = a.frames || [],
    l = i,
    u = n,
    h = ysb(t) ?? jle();
  return c.length === 0 && c.push({
    colno: l,
    filename: h,
    function: kU,
    in_app: !0,
    lineno: u
  }), e;
}
function Awp(e) {
  Eg && Jr.log(`Global Handler attached: ${e}`);
}
function Rwp() {
  return Gu()?.getOptions() || {
    stackParser: () => [],
    attachStacktrace: !1
  };
}
function ysb(e) {
  if (!(!XJ(e) || e.length === 0)) {
    if (e.startsWith("data:")) {
      const t = e.match(/^data:([^;]+)/),
        n = t ? t[1] : "text/javascript",
        i = e.includes("base64,");
      return `<data:${n}${i ? ",base64" : ""}>`;
    }
    return e;
  }
}
var Mwp,
  Dwp,
  VWo,
  qWo = W({
    "globalhandlers.js"() {
      I(), Xu(), uQ(), u$n(), IH(), Mwp = "GlobalHandlers", Dwp = (e = {}) => {
        const t = {
          onerror: !0,
          onunhandledrejection: !0,
          ...e
        };
        return {
          name: Mwp,
          setupOnce() {
            Error.stackTraceLimit = 50;
          },
          setup(n) {
            t.onerror && (vsb(n), Awp("onerror")), t.onunhandledrejection && (_sb(n), Awp("onunhandledrejection"));
          }
        };
      }, VWo = Dwp;
    }
  }),
  zWo,
  Pwp = W({
    "httpcontext.js"() {
      I(), Xu(), IH(), zWo = () => ({
        name: "HttpContext",
        preprocessEvent(e) {
          if (!Q_.navigator && !Q_.location && !Q_.document) return;
          const t = xWo(),
            n = {
              ...t.headers,
              ...e.request?.headers
            };
          e.request = {
            ...t,
            ...e.request,
            headers: n
          };
        }
      });
    }
  }),
  Lwp,
  Nwp,
  Owp,
  Fwp,
  KWo,
  Bwp = W({
    "linkederrors.js"() {
      I(), Xu(), u$n(), Lwp = "cause", Nwp = 5, Owp = "LinkedErrors", Fwp = (e = {}) => {
        const t = e.limit || Nwp,
          n = e.key || Lwp;
        return {
          name: Owp,
          preprocessEvent(i, r, s) {
            const o = s.getOptions();
            z_i(Wpr, o.stackParser, n, t, i, r);
          }
        };
      }, KWo = Fwp;
    }
  });
function Ssb(e, t) {
  const n = Ivn("fetch");
  let i = 0;
  e.on("beforeEnvelope", r => {
    if (i > 3) {
      Jr.warn("[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:", i);
      return;
    }
    n(t, {
      method: "POST",
      body: BOt(r),
      headers: {
        "Content-Type": "application/x-sentry-envelope"
      },
      mode: "cors"
    }).then(s => {
      s.status >= 200 && s.status < 400 && (i = 0);
    }, s => {
      i++, Jr.error("Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/", s);
    });
  });
}
function ksb(e) {
  return !!(e.type === "transaction" && e.spans && e.contexts?.trace && e.contexts.trace.op === "ui.action.click" && e.spans.some(({
    description: t
  }) => t?.includes("#sentry-spotlight")));
}
var Uwp,
  $wp,
  Hwp,
  wsb = W({
    "spotlight.js"() {
      I(), Xu(), MW(), uQ(), Uwp = "SpotlightBrowser", $wp = (e = {}) => {
        const t = e.sidecarUrl || "http://localhost:8969/stream";
        return {
          name: Uwp,
          setup: () => {
            Eg && Jr.log("Using Sidecar URL", t);
          },
          processEvent: n => ksb(n) ? null : n,
          afterAllSetup: n => {
            Ssb(n, t);
          }
        };
      }, Hwp = $wp;
    }
  });
function Csb() {
  return Tsb() ? (Eg && ORe(() => {
    console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
  }), !0) : !1;
}
function Tsb() {
  if (typeof Q_.window > "u") return !1;
  const e = Q_;
  if (e.nw || !(e.chrome || e.browser)?.runtime?.id) return !1;
  const n = jle(),
    i = ["chrome-extension", "moz-extension", "ms-browser-extension", "safari-web-extension"];
  return !(Q_ === Q_.top && i.some(s => n.startsWith(`${s}://`)));
}
var Esb = W({
  "detectBrowserExtension.js"() {
    I(), Xu(), uQ(), IH();
  }
});
function Wwp(e) {
  return [zOt(), Rmt(), GWo(), WWo(), VWo(), KWo(), Mmt(), zWo(), jWo()];
}
function Isb(e = {}) {
  const t = !e.skipBrowserExtensionCheck && Csb();
  let n = e.defaultIntegrations == null ? Wwp() : e.defaultIntegrations;
  const i = {
    ...e,
    enabled: t ? !1 : e.enabled,
    stackParser: mZr(e.stackParser || $Wo),
    integrations: NQr({
      integrations: e.integrations,
      defaultIntegrations: n
    }),
    transport: e.transport || NWo
  };
  return ZQr(LWo, i);
}
function xsb() {}
function Asb(e) {
  e();
}
var Rsb = W({
  "sdk.js"() {
    I(), Xu(), zkp(), ywp(), Twp(), Ewp(), qWo(), Pwp(), Bwp(), vwp(), OWo(), Esb();
  }
});
function Msb(e = {}) {
  const t = Q_.document,
    n = t?.head || t?.body;
  if (!n) {
    Eg && Jr.error("[showReportDialog] Global document not defined");
    return;
  }
  const i = tv(),
    s = Gu()?.getDsn();
  if (!s) {
    Eg && Jr.error("[showReportDialog] DSN not configured");
    return;
  }
  const o = {
      ...e,
      user: {
        ...i.getUser(),
        ...e.user
      },
      eventId: e.eventId || Kfn()
    },
    a = Q_.document.createElement("script");
  a.async = !0, a.crossOrigin = "anonymous", a.src = PQr(s, o);
  const {
    onLoad: c,
    onClose: l
  } = o;
  if (c && (a.onload = c), l) {
    const u = h => {
      if (h.data === "__sentry_reportdialog_closed__") try {
        l();
      } finally {
        Q_.removeEventListener("message", u);
      }
    };
    Q_.addEventListener("message", u);
  }
  n.appendChild(a);
}
var Dsb = W({
    "report-dialog.js"() {
      I(), Xu(), uQ(), IH();
    }
  }),
  Gwp,
  jwp,
  YWo,
  Vwp,
  qwp,
  Psb = W({
    "reportingobserver.js"() {
      I(), Xu(), Gwp = Og, jwp = "ReportingObserver", YWo = new WeakMap(), Vwp = (e = {}) => {
        const t = e.types || ["crash", "deprecation", "intervention"];
        function n(i) {
          if (YWo.has(Gu())) for (const r of i) f5(s => {
            s.setExtra("url", r.url);
            const o = `ReportingObserver [${r.type}]`;
            let a = "No details available";
            if (r.body) {
              const c = {};
              for (const l in r.body) c[l] = r.body[l];
              if (s.setExtra("body", c), r.type === "crash") {
                const l = r.body;
                a = [l.crashId || "", l.reason || ""].join(" ").trim() || a;
              } else a = r.body.message || a;
            }
            Efe(`${o}: ${a}`);
          });
        }
        return {
          name: jwp,
          setupOnce() {
            if (!ues()) return;
            new Gwp.ReportingObserver(n, {
              buffered: !0,
              types: t
            }).observe();
          },
          setup(i) {
            YWo.set(i, !0);
          }
        };
      }, qwp = Vwp;
    }
  });
function Lsb(e, t, n, i, r) {
  if (Ywp(e, n.status, n.url)) {
    const s = Gsb(t, i);
    let o, a, c, l;
    Zwp() && ([o, c] = zwp("Cookie", s), [a, l] = zwp("Set-Cookie", n));
    const u = Xwp({
      url: s.url,
      method: s.method,
      status: n.status,
      requestHeaders: o,
      responseHeaders: a,
      requestCookies: c,
      responseCookies: l,
      error: r,
      type: "fetch"
    });
    Zle(u);
  }
}
function zwp(e, t) {
  const n = Fsb(t.headers);
  let i;
  try {
    const r = n[e] || n[e.toLowerCase()] || void 0;
    r && (i = Kwp(r));
  } catch {}
  return [n, i];
}
function Nsb(e, t, n, i, r) {
  if (Ywp(e, t.status, t.responseURL)) {
    let s, o, a;
    if (Zwp()) {
      try {
        const l = t.getResponseHeader("Set-Cookie") || t.getResponseHeader("set-cookie") || void 0;
        l && (o = Kwp(l));
      } catch {}
      try {
        a = Bsb(t);
      } catch {}
      s = i;
    }
    const c = Xwp({
      url: t.responseURL,
      method: n,
      status: t.status,
      requestHeaders: s,
      responseHeaders: a,
      responseCookies: o,
      error: r,
      type: "xhr"
    });
    Zle(c);
  }
}
function Osb(e) {
  if (e) {
    const t = e["Content-Length"] || e["content-length"];
    if (t) return parseInt(t, 10);
  }
}
function Kwp(e) {
  return e.split("; ").reduce((t, n) => {
    const [i, r] = n.split("=");
    return i && r && (t[i] = r), t;
  }, {});
}
function Fsb(e) {
  const t = {};
  return e.forEach((n, i) => {
    t[i] = n;
  }), t;
}
function Bsb(e) {
  const t = e.getAllResponseHeaders();
  return t ? t.split(`\r
`).reduce((n, i) => {
    const [r, s] = i.split(": ");
    return r && s && (n[r] = s), n;
  }, {}) : {};
}
function Usb(e, t) {
  return e.some(n => typeof n == "string" ? t.includes(n) : n.test(t));
}
function $sb(e, t) {
  return e.some(n => typeof n == "number" ? n === t : t >= n[0] && t <= n[1]);
}
function Hsb(e, t) {
  wbi() && Umt(n => {
    if (Gu() !== e) return;
    const {
        response: i,
        args: r,
        error: s,
        virtualError: o
      } = n,
      [a, c] = r;
    i && Lsb(t, a, i, c, s || o);
  }, !1);
}
function Wsb(e, t) {
  "XMLHttpRequest" in Og && lFt(n => {
    if (Gu() !== e) return;
    const {
        error: i,
        virtualError: r
      } = n,
      s = n.xhr,
      o = s[Bre];
    if (!o) return;
    const {
      method: a,
      request_headers: c
    } = o;
    try {
      Nsb(t, s, a, c, i || r);
    } catch (l) {
      Eg && Jr.warn("Error while extracting response event form XHR response", l);
    }
  });
}
function Ywp(e, t, n) {
  return $sb(e.failedRequestStatusCodes, t) && Usb(e.failedRequestTargets, n) && !G_i(n, Gu());
}
function Xwp(e) {
  const t = Gu(),
    n = t && e.error && e.error instanceof Error ? e.error.stack : void 0,
    i = n && t ? t.getOptions().stackParser(n, 0, 1) : void 0,
    r = `HTTP Client Error with status code: ${e.status}`,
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
        url: e.url,
        method: e.method,
        headers: e.requestHeaders,
        cookies: e.requestCookies
      },
      contexts: {
        response: {
          status_code: e.status,
          headers: e.responseHeaders,
          cookies: e.responseCookies,
          body_size: Osb(e.responseHeaders)
        }
      }
    };
  return IW(s, {
    type: `auto.http.client.${e.type}`,
    handled: !1
  }), s;
}
function Gsb(e, t) {
  return !t && e instanceof Request || e instanceof Request && e.bodyUsed ? e : new Request(e, t);
}
function Zwp() {
  const e = Gu();
  return e ? !!e.getOptions().sendDefaultPii : !1;
}
var Qwp,
  Jwp,
  eCp,
  jsb = W({
    "httpclient.js"() {
      I(), Xu(), MW(), uQ(), Qwp = "HttpClient", Jwp = (e = {}) => {
        const t = {
          failedRequestStatusCodes: [[500, 599]],
          failedRequestTargets: [/.*/],
          ...e
        };
        return {
          name: Qwp,
          setup(n) {
            Hsb(n, t), Wsb(n, t);
          }
        };
      }, eCp = Jwp;
    }
  });
function Vsb(e, t) {
  const n = jpr.document,
    i = jpr.location && tvn(jpr.location.href);
  if (!n || !i) return e;
  const r = e.exception?.values;
  if (!r?.length) return e;
  const s = n.documentElement.innerHTML;
  if (!s) return e;
  const o = ["<!DOCTYPE html>", "<html>", ...s.split(`
`), "</html>"];
  return r.forEach(a => {
    const c = a.stacktrace;
    c?.frames && (c.frames = c.frames.map(l => qsb(l, o, i, t)));
  }), e;
}
function qsb(e, t, n, i) {
  return e.filename !== n || !e.lineno || !t.length || EZr(t, e, i), e;
}
var jpr,
  tCp,
  nCp,
  iCp,
  rCp,
  zsb = W({
    "contextlines.js"() {
      I(), Xu(), jpr = Og, tCp = 7, nCp = "ContextLines", iCp = (e = {}) => {
        const t = e.frameContextLines != null ? e.frameContextLines : tCp;
        return {
          name: nCp,
          processEvent(n) {
            return Vsb(n, t);
          }
        };
      }, rCp = iCp;
    }
  });
function Ksb(e, t) {
  e.on("beforeOutgoingRequestSpan", (n, i) => {
    const s = nv(n).data || {};
    if (!(s[r1] === "http.client")) return;
    const c = s[Lfn] || s["http.url"],
      l = s[Pfn] || s["http.method"];
    if (!XJ(c) || !XJ(l)) return;
    const {
        endpoints: u
      } = t,
      h = mV(c, u),
      p = oCp(i);
    if (h && p) {
      const g = aCp(p);
      if (g) {
        const f = sCp(g);
        n.updateName(`${l} ${c} (${f})`), n.setAttribute("graphql.document", p);
      }
    }
  });
}
function Ysb(e, t) {
  e.on("beforeOutgoingRequestBreadcrumb", (n, i) => {
    const {
      category: r,
      type: s,
      data: o
    } = n;
    if (s === "http" && (r === "fetch" || r === "xhr")) {
      const u = o?.url,
        {
          endpoints: h
        } = t,
        p = mV(u, h),
        g = oCp(i);
      if (p && o && g) {
        const f = aCp(g);
        if (!o.graphql && f) {
          const v = sCp(f);
          o["graphql.document"] = f.query, o["graphql.operation"] = v;
        }
      }
    }
  });
}
function sCp(e) {
  const {
      query: t,
      operationName: n
    } = e,
    {
      operationName: i = n,
      operationType: r
    } = Xsb(t);
  return i ? `${r} ${i}` : `${r}`;
}
function oCp(e) {
  const t = "xhr" in e;
  let n;
  if (t) {
    const i = e.xhr[Bre];
    n = i && uFt(i.body)[0];
  } else {
    const i = Ubi(e.input);
    n = uFt(i)[0];
  }
  return n;
}
function Xsb(e) {
  const t = /^(?:\s*)(query|mutation|subscription)(?:\s*)(\w+)(?:\s*)[{(]/,
    n = /^(?:\s*)(query|mutation|subscription)(?:\s*)[{(]/,
    i = e.match(t);
  if (i) return {
    operationType: i[1],
    operationName: i[2]
  };
  const r = e.match(n);
  return r ? {
    operationType: r[1],
    operationName: void 0
  } : {
    operationType: void 0,
    operationName: void 0
  };
}
function aCp(e) {
  let t;
  try {
    const n = JSON.parse(e);
    !!n.query && (t = n);
  } finally {
    return t;
  }
}
var cCp,
  lCp,
  uCp,
  Zsb = W({
    "graphqlClient.js"() {
      I(), Xu(), MW(), cCp = "GraphQLClient", lCp = e => ({
        name: cCp,
        setup(t) {
          Ksb(t, e), Ysb(t, e);
        }
      }), uCp = lCp;
    }
  });
function Qsb(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function h$n(e) {
  return e?.host?.shadowRoot === e;
}
function p$n(e) {
  return Object.prototype.toString.call(e) === "[object ShadowRoot]";
}
function Jsb(e) {
  return e.includes(" background-clip: text;") && !e.includes(" -webkit-background-clip: text;") && (e = e.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), e;
}
function eob(e) {
  const {
    cssText: t
  } = e;
  if (t.split('"').length < 3) return t;
  const n = ["@import", `url(${JSON.stringify(e.href)})`];
  return e.layerName === "" ? n.push("layer") : e.layerName && n.push(`layer(${e.layerName})`), e.supportsText && n.push(`supports(${e.supportsText})`), e.media.length && n.push(e.media.mediaText), n.join(" ") + ";";
}
function Vpr(e) {
  try {
    const t = e.rules || e.cssRules;
    return t ? Jsb(Array.from(t, dCp).join("")) : null;
  } catch {
    return null;
  }
}
function tob(e) {
  let t = "";
  for (let n = 0; n < e.style.length; n++) {
    const i = e.style,
      r = i[n],
      s = i.getPropertyPriority(r);
    t += `${r}:${i.getPropertyValue(r)}${s ? " !important" : ""};`;
  }
  return `${e.selectorText} { ${t} }`;
}
function dCp(e) {
  let t;
  if (iob(e)) try {
    t = Vpr(e.styleSheet) || eob(e);
  } catch {} else if (rob(e)) {
    let n = e.cssText;
    const i = e.selectorText.includes(":"),
      r = typeof e.style.all == "string" && e.style.all;
    if (r && (n = tob(e)), i && (n = nob(n)), i || r) return n;
  }
  return t || e.cssText;
}
function nob(e) {
  const t = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
  return e.replace(t, "$1\\$2");
}
function iob(e) {
  return "styleSheet" in e;
}
function rob(e) {
  return "selectorText" in e;
}
function sob() {
  return new kGo();
}
function qpr({
  maskInputOptions: e,
  tagName: t,
  type: n
}) {
  return t === "OPTION" && (t = "SELECT"), !!(e[t.toLowerCase()] || n && e[n] || n === "password" || t === "INPUT" && !n && e.text);
}
function m$n({
  isMasked: e,
  element: t,
  value: n,
  maskInputFn: i
}) {
  let r = n || "";
  return e ? (i && (r = i(r, t)), "*".repeat(r.length)) : r;
}
function qZt(e) {
  return e.toLowerCase();
}
function XWo(e) {
  return e.toUpperCase();
}
function oob(e) {
  const t = e.getContext("2d");
  if (!t) return !0;
  const n = 50;
  for (let i = 0; i < e.width; i += n) for (let r = 0; r < e.height; r += n) {
    const s = t.getImageData,
      o = wGo in s ? s[wGo] : s;
    if (new Uint32Array(o.call(t, i, r, Math.min(n, e.width - i), Math.min(n, e.height - r)).data.buffer).some(c => c !== 0)) return !1;
  }
  return !0;
}
function ZWo(e) {
  const t = e.type;
  return e.hasAttribute("data-rr-is-password") ? "password" : t ? qZt(t) : null;
}
function zpr(e, t, n) {
  return t === "INPUT" && (n === "radio" || n === "checkbox") ? e.getAttribute("value") || "" : e.value;
}
function hCp(e, t) {
  let n;
  try {
    n = new URL(e, t ?? window.location.href);
  } catch {
    return null;
  }
  const i = /\.([0-9a-z]+)(?:$)/i;
  return n.pathname.match(i)?.[1] ?? null;
}
function pCp(e) {
  const t = CGo[e];
  if (t) return t;
  const n = window.document;
  let i = window[e];
  if (n && typeof n.createElement == "function") try {
    const r = n.createElement("iframe");
    r.hidden = !0, n.head.appendChild(r);
    const s = r.contentWindow;
    s && s[e] && (i = s[e]), n.head.removeChild(r);
  } catch {}
  return CGo[e] = i.bind(window);
}
function QWo(...e) {
  return pCp("setTimeout")(...e);
}
function mCp(...e) {
  return pCp("clearTimeout")(...e);
}
function gCp(e) {
  try {
    return e.contentDocument;
  } catch {}
}
function JWo() {
  return v0p++;
}
function aob(e) {
  if (e instanceof HTMLFormElement) return "form";
  const t = qZt(e.tagName);
  return _0p.test(t) ? "div" : t;
}
function cob(e) {
  let t = "";
  return e.indexOf("//") > -1 ? t = e.split("/").slice(0, 3).join("/") : t = e.split("/")[0], t = t.split("?")[0], t;
}
function lob(e, t) {
  if (!e || t.size === 0) return e;
  try {
    const n = e.split(";"),
      i = [];
    for (let r of n) {
      if (r = r.trim(), !r) continue;
      const s = r.indexOf(":");
      if (s === -1) {
        i.push(r);
        continue;
      }
      const o = r.slice(0, s).trim();
      t.has(o) || i.push(r);
    }
    return i.join("; ") + (i.length > 0 && e.endsWith(";") ? ";" : "");
  } catch (n) {
    return console.warn("Error filtering CSS properties:", n), e;
  }
}
function Kpr(e, t) {
  return (e || "").replace(y0p, (n, i, r, s, o, a) => {
    const c = r || o || a,
      l = i || s || "";
    if (!c) return n;
    if (S0p.test(c) || k0p.test(c)) return `url(${l}${c}${l})`;
    if (w0p.test(c)) return `url(${l}${c}${l})`;
    if (c[0] === "/") return `url(${l}${cob(t) + c}${l})`;
    const u = t.split("/"),
      h = c.split("/");
    u.pop();
    for (const p of h) p !== "." && (p === ".." ? u.pop() : u.push(p));
    return `url(${l}${u.join("/")}${l})`;
  });
}
function uob(e, t) {
  if (t.trim() === "") return t;
  let n = 0;
  function i(s) {
    let o;
    const a = s.exec(t.substring(n));
    return a ? (o = a[0], n += o.length, o) : "";
  }
  const r = [];
  for (; i(T0p), !(n >= t.length);) {
    let s = i(C0p);
    if (s.slice(-1) === ",") s = zZt(e, s.substring(0, s.length - 1)), r.push(s);else {
      let o = "";
      s = zZt(e, s);
      let a = !1;
      for (;;) {
        const c = t.charAt(n);
        if (c === "") {
          r.push((s + o).trim());
          break;
        } else if (a) c === ")" && (a = !1);else if (c === ",") {
          n += 1, r.push((s + o).trim());
          break;
        } else c === "(" && (a = !0);
        o += c, n += 1;
      }
    }
  }
  return r.join(", ");
}
function zZt(e, t) {
  return !t || t.trim() === "" ? t : Ypr(e, t);
}
function dob(e) {
  return !!(e.tagName === "svg" || e.ownerSVGElement);
}
function Ypr(e, t) {
  let n = TGo.get(e);
  if (n || (n = e.createElement("a"), TGo.set(e, n)), !t) t = "";else if (t.startsWith("blob:") || t.startsWith("data:")) return t;
  return n.setAttribute("href", t), n.href;
}
function fCp(e, t, n, i, r, s, o) {
  if (!i) return i;
  if (n === "src" || n === "href" && !(t === "use" && i[0] === "#")) return zZt(e, i);
  if (n === "xlink:href" && i[0] !== "#") return zZt(e, i);
  if (n === "background" && (t === "table" || t === "td" || t === "th")) return zZt(e, i);
  if (n === "srcset") return uob(e, i);
  if (n === "style") {
    let a = Kpr(i, Ypr(e));
    return o && o.size > 0 && (a = lob(a, o)), a;
  } else if (t === "object" && n === "data") return zZt(e, i);
  return typeof s == "function" ? s(n, i, r) : i;
}
function vCp(e, t, n) {
  return (e === "video" || e === "audio") && t === "autoplay";
}
function hob(e, t, n, i) {
  try {
    if (i && e.matches(i)) return !1;
    if (typeof t == "string") {
      if (e.classList.contains(t)) return !0;
    } else for (let r = e.classList.length; r--;) {
      const s = e.classList[r];
      if (t.test(s)) return !0;
    }
    if (n) return e.matches(n);
  } catch {}
  return !1;
}
function pob(e, t) {
  for (let n = e.classList.length; n--;) {
    const i = e.classList[n];
    if (t.test(i)) return !0;
  }
  return !1;
}
function uIt(e, t, n = 1 / 0, i = 0) {
  return !e || e.nodeType !== e.ELEMENT_NODE || i > n ? -1 : t(e) ? i : uIt(e.parentNode, t, n, i + 1);
}
function KZt(e, t) {
  return n => {
    const i = n;
    if (i === null) return !1;
    try {
      if (e) {
        if (typeof e == "string") {
          if (i.matches(`.${e}`)) return !0;
        } else if (pob(i, e)) return !0;
      }
      return !!(t && i.matches(t));
    } catch {
      return !1;
    }
  };
}
function YZt(e, t, n, i, r, s) {
  try {
    const o = e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
    if (o === null) return !1;
    if (o.tagName === "INPUT") {
      const l = o.getAttribute("autocomplete");
      if (["current-password", "new-password", "cc-number", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-csc"].includes(l)) return !0;
    }
    let a = -1,
      c = -1;
    if (s) {
      if (c = uIt(o, KZt(i, r)), c < 0) return !0;
      a = uIt(o, KZt(t, n), c >= 0 ? c : 1 / 0);
    } else {
      if (a = uIt(o, KZt(t, n)), a < 0) return !1;
      c = uIt(o, KZt(i, r), a >= 0 ? a : 1 / 0);
    }
    return a >= 0 ? c >= 0 ? a <= c : !0 : c >= 0 ? !1 : !!s;
  } catch {}
  return !!s;
}
function mob(e, t, n) {
  const i = e.contentWindow;
  if (!i) return;
  let r = !1,
    s;
  try {
    s = i.document.readyState;
  } catch {
    return;
  }
  if (s !== "complete") {
    const a = QWo(() => {
      r || (t(), r = !0);
    }, n);
    e.addEventListener("load", () => {
      mCp(a), r = !0, t();
    }, {
      once: !0
    });
    return;
  }
  const o = "about:blank";
  if (i.location.href !== o || e.src === o || e.src === "") return QWo(t, 0), e.addEventListener("load", t, {
    once: !0
  });
  e.addEventListener("load", t, {
    once: !0
  });
}
function gob(e, t, n) {
  let i = !1,
    r;
  try {
    r = e.sheet;
  } catch {
    return;
  }
  if (r) return;
  const s = QWo(() => {
    i || (t(), i = !0);
  }, n);
  e.addEventListener("load", () => {
    mCp(s), i = !0, t();
  });
}
function fob(e, t) {
  const {
      doc: n,
      mirror: i,
      blockClass: r,
      blockSelector: s,
      unblockSelector: o,
      maskAllText: a,
      maskAttributeFn: c,
      maskTextClass: l,
      unmaskTextClass: u,
      maskTextSelector: h,
      unmaskTextSelector: p,
      inlineStylesheet: g,
      maskInputOptions: f = {},
      maskTextFn: v,
      maskInputFn: b,
      dataURLOptions: y = {},
      inlineImages: w,
      recordCanvas: E,
      keepIframeSrcFn: x,
      newlyAddedElement: A = !1,
      ignoreCSSAttributes: M
    } = t,
    D = vob(n, i);
  switch (e.nodeType) {
    case e.DOCUMENT_NODE:
      return e.compatMode !== "CSS1Compat" ? {
        type: R4.Document,
        childNodes: [],
        compatMode: e.compatMode
      } : {
        type: R4.Document,
        childNodes: []
      };
    case e.DOCUMENT_TYPE_NODE:
      return {
        type: R4.DocumentType,
        name: e.name,
        publicId: e.publicId,
        systemId: e.systemId,
        rootId: D
      };
    case e.ELEMENT_NODE:
      return bob(e, {
        doc: n,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        inlineStylesheet: g,
        maskAttributeFn: c,
        maskInputOptions: f,
        maskInputFn: b,
        dataURLOptions: y,
        inlineImages: w,
        recordCanvas: E,
        keepIframeSrcFn: x,
        newlyAddedElement: A,
        rootId: D,
        maskTextClass: l,
        unmaskTextClass: u,
        maskTextSelector: h,
        unmaskTextSelector: p,
        ignoreCSSAttributes: M
      });
    case e.TEXT_NODE:
      return _ob(e, {
        doc: n,
        maskAllText: a,
        maskTextClass: l,
        unmaskTextClass: u,
        maskTextSelector: h,
        unmaskTextSelector: p,
        maskTextFn: v,
        maskInputOptions: f,
        maskInputFn: b,
        rootId: D
      });
    case e.CDATA_SECTION_NODE:
      return {
        type: R4.CDATA,
        textContent: "",
        rootId: D
      };
    case e.COMMENT_NODE:
      return {
        type: R4.Comment,
        textContent: e.textContent || "",
        rootId: D
      };
    default:
      return !1;
  }
}
function vob(e, t) {
  if (!t.hasNode(e)) return;
  const n = t.getId(e);
  return n === 1 ? void 0 : n;
}