function WVo() {
  const e = jle(),
    {
      referrer: t
    } = JS.document || {},
    {
      userAgent: n
    } = JS.navigator || {},
    i = {
      ...(t && {
        Referer: t
      }),
      ...(n && {
        "User-Agent": n
      })
    };
  return {
    url: e,
    headers: i
  };
}
I(), Xu(), I(), Xu();
function cgr(e, t) {
  const n = jVo(e, t),
    i = {
      type: nwb(t),
      value: iwb(t)
    };
  return n.length && (i.stacktrace = {
    frames: n
  }), i.type === void 0 && i.value === "" && (i.value = "Unrecoverable error caught"), i;
}
function Qkb(e, t, n, i) {
  const s = Gu()?.getOptions().normalizeDepth,
    o = owb(t),
    a = {
      __serialized__: Hfn(t, s)
    };
  if (o) return {
    exception: {
      values: [cgr(e, o)]
    },
    extra: a
  };
  const c = {
    exception: {
      values: [{
        type: mKe(t) ? t.constructor.name : i ? "UnhandledRejection" : "Error",
        value: rwb(t, {
          isUnhandledRejection: i
        })
      }]
    },
    extra: a
  };
  if (n) {
    const l = jVo(e, n);
    l.length && (c.exception.values[0].stacktrace = {
      frames: l
    });
  }
  return c;
}
function GVo(e, t) {
  return {
    exception: {
      values: [cgr(e, t)]
    }
  };
}
function jVo(e, t) {
  const n = t.stacktrace || t.stack || "",
    i = ewb(t),
    r = twb(t);
  try {
    return e(n, i, r);
  } catch {}
  return [];
}
var Jkb = /Minified React error #\d+;/i;
function ewb(e) {
  return e && Jkb.test(e.message) ? 1 : 0;
}
function twb(e) {
  return typeof e.framesToPop == "number" ? e.framesToPop : 0;
}
function zAp(e) {
  return typeof WebAssembly < "u" && typeof WebAssembly.Exception < "u" ? e instanceof WebAssembly.Exception : !1;
}
function nwb(e) {
  const t = e?.name;
  return !t && zAp(e) ? e.message && Array.isArray(e.message) && e.message.length == 2 ? e.message[0] : "WebAssembly.Exception" : t;
}
function iwb(e) {
  const t = e?.message;
  return zAp(e) ? Array.isArray(e.message) && e.message.length == 2 ? e.message[1] : "wasm exception" : t ? t.error && typeof t.error.message == "string" ? t.error.message : t : "No error message";
}
function KAp(e, t, n, i) {
  const r = n?.syntheticException || void 0,
    s = lgr(e, t, r, i);
  return IW(s), s.level = "error", n?.event_id && (s.event_id = n.event_id), U5e(s);
}
function YAp(e, t, n = "info", i, r) {
  const s = i?.syntheticException || void 0,
    o = VVo(e, t, s, r);
  return o.level = n, i?.event_id && (o.event_id = i.event_id), U5e(o);
}
function lgr(e, t, n, i, r) {
  let s;
  if (AOt(t) && t.error) return GVo(e, t.error);
  if (Tfn(t) || yZr(t)) {
    const o = t;
    if ("stack" in t) s = GVo(e, t);else {
      const a = o.name || (Tfn(o) ? "DOMError" : "DOMException"),
        c = o.message ? `${a}: ${o.message}` : a;
      s = VVo(e, c, n, i), vKe(s, c);
    }
    return "code" in o && (s.tags = {
      ...s.tags,
      "DOMException.code": `${o.code}`
    }), s;
  }
  return CCe(t) ? GVo(e, t) : aY(t) || mKe(t) ? (s = Qkb(e, t, n, r), IW(s, {
    synthetic: !0
  }), s) : (s = VVo(e, t, n, i), vKe(s, `${t}`, void 0), IW(s, {
    synthetic: !0
  }), s);
}
function VVo(e, t, n, i) {
  const r = {};
  if (i && n) {
    const s = jVo(e, n);
    s.length && (r.exception = {
      values: [{
        value: t,
        stacktrace: {
          frames: s
        }
      }]
    }), IW(r, {
      synthetic: !0
    });
  }
  if (mmt(t)) {
    const {
      __sentry_template_string__: s,
      __sentry_template_values__: o
    } = t;
    return r.logentry = {
      message: s,
      params: o
    }, r;
  }
  return r.message = t, r;
}
function rwb(e, {
  isUnhandledRejection: t
}) {
  const n = u_i(e),
    i = t ? "promise rejection" : "exception";
  return AOt(e) ? `Event \`ErrorEvent\` captured as ${i} with message \`${e.message}\`` : mKe(e) ? `Event \`${swb(e)}\` (type=${e.type}) captured as ${i}` : `Object captured as ${i} with keys: ${n}`;
}
function swb(e) {
  try {
    const t = Object.getPrototypeOf(e);
    return t ? t.constructor.name : void 0;
  } catch {}
}
function owb(e) {
  for (const t in e) if (Object.prototype.hasOwnProperty.call(e, t)) {
    const n = e[t];
    if (n instanceof Error) return n;
  }
}
var XAp = class extends Jfn {
  constructor(e) {
    const t = awb(e),
      n = JS.SENTRY_SDK_SOURCE || pes();
    oJr(t, "browser", ["browser"], n), t._metadata?.sdk && (t._metadata.sdk.settings = {
      infer_ip: t.sendDefaultPii ? "auto" : "never",
      ...t._metadata.sdk.settings
    }), super(t);
    const {
        sendDefaultPii: i,
        sendClientReports: r,
        enableLogs: s,
        _experiments: o,
        enableMetrics: a
      } = this._options,
      c = a ?? o?.enableMetrics ?? !0;
    JS.document && (r || s || c) && JS.document.addEventListener("visibilitychange", () => {
      JS.document.visibilityState === "hidden" && (r && this._flushOutcomes(), s && Xfn(this), c && Qfn(this));
    }), i && this.on("beforeSendSession", sJr);
  }
  eventFromException(e, t) {
    return KAp(this._options.stackParser, e, t, this._options.attachStacktrace);
  }
  eventFromMessage(e, t = "info", n) {
    return YAp(this._options.stackParser, e, t, n, this._options.attachStacktrace);
  }
  _prepareEvent(e, t, n, i) {
    return e.platform = e.platform || "javascript", super._prepareEvent(e, t, n, i);
  }
};
function awb(e) {
  return {
    release: typeof __SENTRY_RELEASE__ == "string" ? __SENTRY_RELEASE__ : JS.SENTRY_RELEASE?.id,
    sendClientReports: !0,
    parentSpanIsAlwaysRootSpan: !0,
    ...e
  };
}
I(), Xu(), MW();
var cwb = 40;
function lwb(e, t = Ivn("fetch")) {
  let n = 0,
    i = 0;
  async function r(s) {
    const o = s.body.length;
    n += o, i++;
    const a = {
      body: s.body,
      method: "POST",
      referrerPolicy: "strict-origin",
      headers: e.headers,
      keepalive: n <= 6e4 && i < 15,
      ...e.fetchOptions
    };
    try {
      const c = await t(e.url, a);
      return {
        statusCode: c.status,
        headers: {
          "x-sentry-rate-limits": c.headers.get("X-Sentry-Rate-Limits"),
          "retry-after": c.headers.get("Retry-After")
        }
      };
    } catch (c) {
      throw z9c("fetch"), c;
    } finally {
      n -= o, i--;
    }
  }
  return GOt(e, r, evn(e.bufferSize || cwb));
}
I(), Xu();
var uwb = 30,
  dwb = 50;
function qVo(e, t, n, i) {
  const r = {
    filename: e,
    function: t === "<anonymous>" ? kU : t,
    in_app: !0
  };
  return n !== void 0 && (r.lineno = n), i !== void 0 && (r.colno = i), r;
}
var hwb = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
  pwb = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
  mwb = /\((\S*)(?::(\d+))(?::(\d+))\)/,
  gwb = /at (.+?) ?\(data:(.+?),/,
  fwb = e => {
    const t = e.match(gwb);
    if (t) return {
      filename: `<data:${t[2]}>`,
      function: t[1]
    };
    const n = hwb.exec(e);
    if (n) {
      const [, r, s, o] = n;
      return qVo(r, kU, +s, +o);
    }
    const i = pwb.exec(e);
    if (i) {
      if (i[2] && i[2].indexOf("eval") === 0) {
        const a = mwb.exec(i[2]);
        a && (i[2] = a[1], i[3] = a[2], i[4] = a[3]);
      }
      const [s, o] = ZAp(i[1] || kU, i[2]);
      return qVo(o, s, i[3] ? +i[3] : void 0, i[4] ? +i[4] : void 0);
    }
  },
  zVo = [uwb, fwb],
  vwb = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
  _wb = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
  bwb = e => {
    const t = vwb.exec(e);
    if (t) {
      if (t[3] && t[3].indexOf(" > eval") > -1) {
        const s = _wb.exec(t[3]);
        s && (t[1] = t[1] || "eval", t[3] = s[1], t[4] = s[2], t[5] = "");
      }
      let i = t[3],
        r = t[1] || kU;
      return [r, i] = ZAp(r, i), qVo(i, r, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0);
    }
  },
  ywb = [dwb, bwb],
  Swb = [zVo, ywb],
  kwb = Jvi(...Swb),
  ZAp = (e, t) => {
    const n = e.indexOf("safari-extension") !== -1,
      i = e.indexOf("safari-web-extension") !== -1;
    return n || i ? [e.indexOf("@") !== -1 ? e.split("@")[0] : kU, n ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t];
  };
I(), Xu();
function wwb(e, {
  metadata: t,
  tunnel: n,
  dsn: i
}) {
  const r = {
      event_id: e.event_id,
      sent_at: new Date().toISOString(),
      ...(t?.sdk && {
        sdk: {
          name: t.sdk.name,
          version: t.sdk.version
        }
      }),
      ...(!!n && !!i && {
        dsn: Kle(i)
      })
    },
    s = Cwb(e);
  return ZJ(r, [s]);
}
function Cwb(e) {
  return [{
    type: "user_report"
  }, e];
}
I(), Xu(), I(), Xu(), MW(), I();
var $g = !1,
  fQt = 1024,
  Twb = "Breadcrumbs",
  Ewb = (e = {}) => {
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
      name: Twb,
      setup(n) {
        t.console && KOt(Rwb(n)), t.dom && Des(xwb(n, t.dom)), t.xhr && lFt(Mwb(n)), t.fetch && Umt(Dwb(n)), t.history && jmt(Pwb(n)), t.sentry && n.on("beforeSendEvent", Iwb(n));
      }
    };
  },
  QAp = Ewb;
function Iwb(e) {
  return function (n) {
    Gu() === e && v5({
      category: `sentry.${n.type === "transaction" ? "transaction" : "event"}`,
      event_id: n.event_id,
      level: n.level,
      message: F5e(n)
    }, {
      event: n
    });
  };
}
function xwb(e, t) {
  return function (i) {
    if (Gu() !== e) return;
    let r,
      s,
      o = typeof t == "object" ? t.serializeAttribute : void 0,
      a = typeof t == "object" && typeof t.maxStringLength == "number" ? t.maxStringLength : void 0;
    a && a > fQt && ($g && Jr.warn(`\`dom.maxStringLength\` cannot exceed ${fQt}, but a value of ${a} was configured. Sentry will use ${fQt} instead.`), a = fQt), typeof o == "string" && (o = [o]);
    try {
      const l = i.event,
        u = Lwb(l) ? l.target : l;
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
var Awb = 5e3;
function Rwb(e) {
  let t,
    n,
    i,
    r = 0;
  return function (o) {
    if (Gu() !== e) return;
    const a = Date.now(),
      c = t;
    if (i && c && a - r < Awb && o.level === n && o.args.length === c.length && o.args.every((h, p) => typeof h == "string" && h === c[p]) && fx().getLastBreadcrumb()?.data === i) {
      r = a;
      const h = i.repeat;
      i.repeat = (typeof h == "number" ? h : 1) + 1;
      return;
    }
    t = o.args, n = o.level, r = a, i = void 0;
    const l = o.args.map(h => typeof h == "string" && h.length > fQt ? MOt(h, fQt) : h),
      u = {
        category: "console",
        data: {
          arguments: o.args,
          logger: "console"
        },
        level: YOt(o.level),
        message: fKe(l, " ")
      };
    if (o.level === "assert") if (o.args[0] === !1) u.message = `Assertion failed: ${fKe(l.slice(1), " ") || "console.assert"}`, u.data.arguments = o.args.slice(1);else return;
    i = u.data, v5(u, {
      input: o.args,
      level: o.level
    });
  };
}
function Mwb(e) {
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
function Dwb(e) {
  return function (n) {
    if (Gu() !== e) return;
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
        c = {
          category: "fetch",
          data: o,
          level: "error",
          type: "http"
        };
      e.emit("beforeOutgoingRequestBreadcrumb", c, a), v5(c, a);
    } else {
      const o = n.response,
        a = {
          ...n.fetchData,
          status_code: o?.status
        };
      s.request_body_size = n.fetchData.request_body_size, s.response_body_size = n.fetchData.response_body_size, s.status_code = o?.status;
      const c = {
          input: n.args,
          response: o,
          startTimestamp: i,
          endTimestamp: r
        },
        l = {
          category: "fetch",
          data: a,
          type: "http",
          level: gvn(a.status_code)
        };
      e.emit("beforeOutgoingRequestBreadcrumb", l, c), v5(l, c);
    }
  };
}
function Pwb(e) {
  return function (n) {
    if (Gu() !== e) return;
    let i = n.from,
      r = n.to;
    const s = Pre(JS.location.href);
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
function Lwb(e) {
  return !!e && !!e.target;
}
I(), Xu();
var Nwb = ["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "BroadcastChannel", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "SharedWorker", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload"],
  Owb = "BrowserApiErrors",
  Fwb = (e = {}) => {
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
      name: Owb,
      setupOnce() {
        t.setTimeout && dA(JS, "setTimeout", eRp), t.setInterval && dA(JS, "setInterval", eRp), t.requestAnimationFrame && dA(JS, "requestAnimationFrame", Bwb), t.XMLHttpRequest && "XMLHttpRequest" in JS && dA(XMLHttpRequest.prototype, "send", Uwb);
        const n = t.eventTarget;
        n && (Array.isArray(n) ? n : Nwb).forEach(r => $wb(r, t));
      }
    };
  },
  JAp = Fwb;
function eRp(e) {
  return function (...t) {
    const n = t[0];
    return t[0] = gQt(n, {
      mechanism: {
        handled: !1,
        type: `auto.browser.browserapierrors.${oY(e)}`
      }
    }), e.apply(this, t);
  };
}
function Bwb(e) {
  return function (t) {
    return e.apply(this, [gQt(t, {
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
function Uwb(e) {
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
        return a && (o.mechanism.data.handler = oY(a)), gQt(s, o);
      });
    }), e.apply(this, t);
  };
}
function $wb(e, t) {
  const i = JS[e]?.prototype;
  i?.hasOwnProperty?.("addEventListener") && (dA(i, "addEventListener", function (r) {
    return function (s, o, a) {
      try {
        Hwb(o) && (o.handleEvent = gQt(o.handleEvent, {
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
      return t.unregisterOriginalCallbacks && Wwb(this, s, o), r.apply(this, [s, gQt(o, {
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
function Hwb(e) {
  return typeof e.handleEvent == "function";
}
function Wwb(e, t, n) {
  e && typeof e == "object" && "removeEventListener" in e && typeof e.removeEventListener == "function" && e.removeEventListener(t, n);
}
I(), Xu(), MW();
var tRp = () => ({
  name: "BrowserSession",
  setupOnce() {
    if (typeof JS.document > "u") {
      $g && Jr.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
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
I(), Xu();
var Gwb = "GlobalHandlers",
  jwb = (e = {}) => {
    const t = {
      onerror: !0,
      onunhandledrejection: !0,
      ...e
    };
    return {
      name: Gwb,
      setupOnce() {
        Error.stackTraceLimit = Math.max(Error.stackTraceLimit ?? 0, 50);
      },
      setup(n) {
        t.onerror && (Vwb(n), sRp("onerror")), t.onunhandledrejection && (qwb(n), sRp("onunhandledrejection"));
      }
    };
  },
  nRp = jwb;
function Vwb(e) {
  i_i(t => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = oRp();
    if (Gu() !== e || qAp()) return;
    const {
        msg: r,
        url: s,
        line: o,
        column: a,
        error: c
      } = t,
      l = zwb(lgr(n, c || r, void 0, i, !1), s, o, a);
    l.level = "error", Zle(l, {
      originalException: c,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onerror"
      }
    });
  });
}
function qwb(e) {
  s_i(t => {
    const {
      stackParser: n,
      attachStacktrace: i
    } = oRp();
    if (Gu() !== e || qAp()) return;
    const r = iRp(t),
      s = Gle(r) ? rRp(r) : lgr(n, r, void 0, i, !0);
    s.level = "error", Zle(s, {
      originalException: r,
      mechanism: {
        handled: !1,
        type: "auto.browser.global_handlers.onunhandledrejection"
      }
    });
  });
}
function iRp(e) {
  if (Gle(e)) return e;
  try {
    if ("reason" in e) return e.reason;
    if ("detail" in e && "reason" in e.detail) return e.detail.reason;
  } catch {}
  return e;
}
function rRp(e) {
  return {
    exception: {
      values: [{
        type: "UnhandledRejection",
        value: `Non-Error promise rejection captured with value: ${String(e)}`
      }]
    }
  };
}
function zwb(e, t, n, i) {
  const r = e.exception = e.exception || {},
    s = r.values = r.values || [],
    o = s[0] = s[0] || {},
    a = o.stacktrace = o.stacktrace || {},
    c = a.frames = a.frames || [],
    l = i,
    u = n,
    h = Kwb(t) ?? jle();
  return c.length === 0 && c.push({
    colno: l,
    filename: h,
    function: kU,
    in_app: !0,
    lineno: u
  }), e;
}
function sRp(e) {
  $g && Jr.log(`Global Handler attached: ${e}`);
}
function oRp() {
  return Gu()?.getOptions() || {
    stackParser: () => [],
    attachStacktrace: !1
  };
}
function Kwb(e) {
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
I(), Xu();
var aRp = () => ({
  name: "HttpContext",
  preprocessEvent(e) {
    if (!JS.navigator && !JS.location && !JS.document) return;
    const t = WVo(),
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
I(), Xu();
var Ywb = "cause",
  Xwb = 5,
  Zwb = "LinkedErrors",
  Qwb = (e = {}) => {
    const t = e.limit || Xwb,
      n = e.key || Ywb;
    return {
      name: Zwb,
      preprocessEvent(i, r, s) {
        const o = s.getOptions();
        z_i(cgr, o.stackParser, n, t, i, r);
      }
    };
  },
  KVo = Qwb;
I(), Xu(), MW();
var Jwb = "SpotlightBrowser",
  eCb = (e = {}) => {
    const t = e.sidecarUrl || "http://localhost:8969/stream";
    return {
      name: Jwb,
      setup: () => {
        $g && Jr.log("Using Sidecar URL", t);
      },
      processEvent: n => nCb(n) ? null : n,
      afterAllSetup: n => {
        tCb(n, t);
      }
    };
  };
function tCb(e, t) {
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
var cRp = eCb;
function nCb(e) {
  return !!(e.type === "transaction" && e.spans && e.contexts?.trace && e.contexts.trace.op === "ui.action.click" && e.spans.some(({
    description: t
  }) => t?.includes("#sentry-spotlight")));
}
I(), Xu();
function iCb() {
  return rCb() ? ($g && ORe(() => {
    console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
  }), !0) : !1;
}
function rCb() {
  if (typeof JS.window > "u") return !1;
  const e = JS;
  if (e.nw || !(e.chrome || e.browser)?.runtime?.id) return !1;
  const n = jle(),
    i = ["chrome-extension", "moz-extension", "ms-browser-extension", "safari-web-extension"];
  return !(JS === JS.top && i.some(s => n.startsWith(`${s}://`)));
}
function lRp(e) {
  return [zOt(), Rmt(), JAp(), QAp(), nRp(), KVo(), Mmt(), aRp(), tRp()];
}
function sCb(e = {}) {
  const t = !e.skipBrowserExtensionCheck && iCb();
  let n = e.defaultIntegrations == null ? lRp(e) : e.defaultIntegrations;
  if (e.spotlight) {
    n || (n = []);
    const r = typeof e.spotlight == "string" ? {
      sidecarUrl: e.spotlight
    } : void 0;
    n.push(cRp(r));
  }
  const i = {
    ...e,
    enabled: t ? !1 : e.enabled,
    stackParser: mZr(e.stackParser || kwb),
    integrations: NQr({
      integrations: e.integrations,
      defaultIntegrations: n
    }),
    transport: e.transport || lwb
  };
  return ZQr(XAp, i);
}
function oCb() {}
function aCb(e) {
  e();
}
I(), Xu();
function cCb(e = {}) {
  const t = JS.document,
    n = t?.head || t?.body;
  if (!n) {
    $g && Jr.error("[showReportDialog] Global document not defined");
    return;
  }
  const i = tv(),
    s = Gu()?.getDsn();
  if (!s) {
    $g && Jr.error("[showReportDialog] DSN not configured");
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
    a = JS.document.createElement("script");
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
        JS.removeEventListener("message", u);
      }
    };
    JS.addEventListener("message", u);
  }
  n.appendChild(a);
}
I(), Xu(), I(), Xu();
var lCb = Og,
  uCb = "ReportingObserver",
  uRp = new WeakMap(),
  dCb = (e = {}) => {
    const t = e.types || ["crash", "deprecation", "intervention"];
    function n(i) {
      if (uRp.has(Gu())) for (const r of i) f5(s => {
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
      name: uCb,
      setupOnce() {
        if (!ues()) return;
        new lCb.ReportingObserver(n, {
          buffered: !0,
          types: t
        }).observe();
      },
      setup(i) {
        uRp.set(i, !0);
      }
    };
  },
  hCb = dCb;
I(), Xu(), MW();
var pCb = "HttpClient",
  mCb = (e = {}) => {
    const t = {
      failedRequestStatusCodes: [[500, 599]],
      failedRequestTargets: [/.*/],
      ...e
    };
    return {
      name: pCb,
      setup(n) {
        wCb(n, t), CCb(n, t);
      }
    };
  },
  gCb = mCb;
function fCb(e, t, n, i, r) {
  if (pRp(e, n.status, n.url)) {
    const s = TCb(t, i);
    let o, a, c, l;
    gRp() && ([o, c] = dRp("Cookie", s), [a, l] = dRp("Set-Cookie", n));
    const u = mRp({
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
function dRp(e, t) {
  const n = bCb(t.headers);
  let i;
  try {
    const r = n[e] || n[e.toLowerCase()] || void 0;
    r && (i = hRp(r));
  } catch {}
  return [n, i];
}
function vCb(e, t, n, i, r) {
  if (pRp(e, t.status, t.responseURL)) {
    let s, o, a;
    if (gRp()) {
      try {
        const l = t.getResponseHeader("Set-Cookie") || t.getResponseHeader("set-cookie") || void 0;
        l && (o = hRp(l));
      } catch {}
      try {
        a = yCb(t);
      } catch {}
      s = i;
    }
    const c = mRp({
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
function _Cb(e) {
  if (e) {
    const t = e["Content-Length"] || e["content-length"];
    if (t) return parseInt(t, 10);
  }
}
function hRp(e) {
  return e.split("; ").reduce((t, n) => {
    const [i, r] = n.split("=");
    return i && r && (t[i] = r), t;
  }, {});
}
function bCb(e) {
  const t = {};
  return e.forEach((n, i) => {
    t[i] = n;
  }), t;
}
function yCb(e) {
  const t = e.getAllResponseHeaders();
  return t ? t.split(`\r
`).reduce((n, i) => {
    const [r, s] = i.split(": ");
    return r && s && (n[r] = s), n;
  }, {}) : {};
}
function SCb(e, t) {
  return e.some(n => typeof n == "string" ? t.includes(n) : n.test(t));
}
function kCb(e, t) {
  return e.some(n => typeof n == "number" ? n === t : t >= n[0] && t <= n[1]);
}
function wCb(e, t) {
  wbi() && Umt(n => {
    if (Gu() !== e) return;
    const {
        response: i,
        args: r,
        error: s,
        virtualError: o
      } = n,
      [a, c] = r;
    i && fCb(t, a, i, c, s || o);
  }, !1);
}
function CCb(e, t) {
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
      vCb(t, s, a, c, i || r);
    } catch (l) {
      $g && Jr.warn("Error while extracting response event form XHR response", l);
    }
  });
}
function pRp(e, t, n) {
  return kCb(e.failedRequestStatusCodes, t) && SCb(e.failedRequestTargets, n) && !G_i(n, Gu());
}
function mRp(e) {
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
          body_size: _Cb(e.responseHeaders)
        }
      }
    };
  return IW(s, {
    type: `auto.http.client.${e.type}`,
    handled: !1
  }), s;
}
function TCb(e, t) {
  return !t && e instanceof Request || e instanceof Request && e.bodyUsed ? e : new Request(e, t);
}
function gRp() {
  const e = Gu();
  return e ? !!e.getOptions().sendDefaultPii : !1;
}
I(), Xu();
var YVo = Og,
  ECb = 7,
  ICb = "ContextLines",
  xCb = (e = {}) => {
    const t = e.frameContextLines != null ? e.frameContextLines : ECb;
    return {
      name: ICb,
      processEvent(n) {
        return RCb(n, t);
      }
    };
  },
  ACb = xCb;
function RCb(e, t) {
  const n = YVo.document,
    i = YVo.location && tvn(YVo.location.href);
  if (!n || !i) return e;
  const r = e.exception?.values;
  if (!r?.length) return e;
  const s = n.documentElement.innerHTML;
  if (!s) return e;
  const o = ["<!DOCTYPE html>", "<html>", ...s.split(`
`), "</html>"];
  return r.forEach(a => {
    const c = a.stacktrace;
    c?.frames && (c.frames = c.frames.map(l => MCb(l, o, i, t)));
  }), e;
}
function MCb(e, t, n, i) {
  return e.filename !== n || !e.lineno || !t.length || EZr(t, e, i), e;
}
I(), Xu(), MW();
var DCb = "GraphQLClient",
  PCb = e => ({
    name: DCb,
    setup(t) {
      LCb(t, e), NCb(t, e);
    }
  });
function LCb(e, t) {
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
      p = vRp(i);
    if (h && p) {
      const g = _Rp(p);
      if (g) {
        const f = fRp(g);
        n.updateName(`${l} ${c} (${f})`), n.setAttribute("graphql.document", p);
      }
    }
  });
}
function NCb(e, t) {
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
        g = vRp(i);
      if (p && o && g) {
        const f = _Rp(g);
        if (!o.graphql && f) {
          const v = fRp(f);
          o["graphql.document"] = f.query, o["graphql.operation"] = v;
        }
      }
    }
  });
}
function fRp(e) {
  const {
      query: t,
      operationName: n
    } = e,
    {
      operationName: i = n,
      operationType: r
    } = OCb(t);
  return i ? `${r} ${i}` : `${r}`;
}
function vRp(e) {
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
function OCb(e) {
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
function _Rp(e) {
  let t;
  try {
    const n = JSON.parse(e);
    !!n.query && (t = n);
  } finally {
    return t;
  }
}
var FCb = PCb;
Xu(), I(), Xu(), MW(), I();
function BCb(e) {
  return e.split(",").some(t => t.trim().startsWith("sentry-"));
}
function bRp(e) {
  try {
    return new URL(e, JS.location.origin).href;
  } catch {
    return;
  }
}
function UCb(e) {
  return e.entryType === "resource" && "initiatorType" in e && typeof e.nextHopProtocol == "string" && (e.initiatorType === "fetch" || e.initiatorType === "xmlhttprequest");
}
function yRp(e) {
  try {
    return new Headers(e);
  } catch {
    return;
  }
}
var SRp = new WeakMap(),
  XVo = new Map(),
  ZVo = {
    traceFetch: !0,
    traceXHR: !0,
    enableHTTPTimings: !0,
    trackFetchStreamPerformance: !1
  };
function kRp(e, t) {
  const {
      traceFetch: n,
      traceXHR: i,
      trackFetchStreamPerformance: r,
      shouldCreateSpanForRequest: s,
      enableHTTPTimings: o,
      tracePropagationTargets: a,
      onRequestSpanStart: c,
      onRequestSpanEnd: l
    } = {
      ...ZVo,
      ...t
    },
    u = typeof s == "function" ? s : f => !0,
    h = f => $Cb(f, a),
    p = {},
    g = e.getOptions().propagateTraceparent;
  n && (e.addEventProcessor(f => (f.type === "transaction" && f.spans && f.spans.forEach(v => {
    if (v.op === "http.client") {
      const b = XVo.get(v.span_id);
      b && (v.timestamp = b / 1e3, XVo.delete(v.span_id));
    }
  }), f)), r && des(f => {
    if (f.response) {
      const v = SRp.get(f.response);
      v && f.endTimestamp && XVo.set(v, f.endTimestamp);
    }
  }), Umt(f => {
    const v = CJr(f, u, h, p, {
      propagateTraceparent: g,
      onRequestSpanEnd: l
    });
    if (f.response && f.fetchData.__span && SRp.set(f.response, f.fetchData.__span), v) {
      const b = bRp(f.fetchData.url),
        y = b ? Pre(b).host : void 0;
      v.setAttributes({
        "http.url": b,
        "server.address": y
      }), o && wRp(v), c?.(v, {
        headers: f.headers
      });
    }
  })), i && lFt(f => {
    const v = HCb(f, u, h, p, g, l);
    v && (o && wRp(v), c?.(v, {
      headers: yRp(f.xhr.__sentry_xhr_v3__?.request_headers)
    }));
  });
}
function wRp(e) {
  const {
    url: t
  } = nv(e).data;
  if (!t || typeof t != "string") return;
  const n = PKe("resource", ({
    entries: i
  }) => {
    i.forEach(r => {
      UCb(r) && r.name.endsWith(t) && (e.setAttributes(Res(r)), setTimeout(n));
    });
  });
}
function $Cb(e, t) {
  const n = jle();
  if (n) {
    let i, r;
    try {
      i = new URL(e, n), r = new URL(n).origin;
    } catch {
      return !1;
    }
    const s = i.origin === r;
    return t ? mV(i.toString(), t) || s && mV(i.pathname, t) : s;
  } else {
    const i = !!e.match(/^\/(?!\/)/);
    return t ? mV(e, t) : i;
  }
}
function HCb(e, t, n, i, r, s) {
  const o = e.xhr,
    a = o?.[Bre];
  if (!o || o.__sentry_own_request__ || !a) return;
  const {
      url: c,
      method: l
    } = a,
    u = i$() && t(c);
  if (e.endTimestamp && u) {
    const y = o.__sentry_xhr_span_id__;
    if (!y) return;
    const w = i[y];
    w && a.status_code !== void 0 && (bmt(w, a.status_code), w.end(), s?.(w, {
      headers: yRp(Nes(o)),
      error: e.error
    }), delete i[y]);
    return;
  }
  const h = bRp(c),
    p = Pre(h || c),
    g = tvn(c),
    f = !!bM(),
    v = u && f ? xCe({
      name: `${l} ${g}`,
      attributes: {
        url: c,
        type: "xhr",
        "http.method": l,
        "http.url": h,
        "server.address": p?.host,
        [VC]: "auto.http.browser",
        [r1]: "http.client",
        ...(p?.search && {
          "http.query": p?.search
        }),
        ...(p?.hash && {
          "http.fragment": p?.hash
        })
      }
    }) : new Tfe();
  o.__sentry_xhr_span_id__ = v.spanContext().spanId, i[o.__sentry_xhr_span_id__] = v, n(c) && WCb(o, i$() && f ? v : void 0, r);
  const b = Gu();
  return b && b.emit("beforeOutgoingRequestSpan", v, e), v;
}
function WCb(e, t, n) {
  const {
    "sentry-trace": i,
    baggage: r,
    traceparent: s
  } = Amt({
    span: t,
    propagateTraceparent: n
  });
  i && GCb(e, i, r, s);
}
function GCb(e, t, n, i) {
  const r = e.__sentry_xhr_v3__?.request_headers;
  if (!(r?.["sentry-trace"] || !e.setRequestHeader)) try {
    if (e.setRequestHeader("sentry-trace", t), i && !r?.traceparent && e.setRequestHeader("traceparent", i), n) {
      const s = r?.baggage;
      (!s || !BCb(s)) && e.setRequestHeader("baggage", n);
    }
  } catch {}
}
I(), Xu(), MW(), I(), Xu();