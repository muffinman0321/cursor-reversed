function luE(t) {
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
E(), vh();
var ycb = () => ({
  name: "HttpContext",
  preprocessEvent(t) {
    if (!jw.navigator && !jw.location && !jw.document) return;
    const e = tFc(),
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
E(), vh();
var cuE = "cause",
  uuE = 5,
  duE = "LinkedErrors",
  huE = (t = {}) => {
    const e = t.limit || uuE,
      n = t.key || cuE;
    return {
      name: duE,
      preprocessEvent(i, r, s) {
        const o = s.getOptions();
        M_r(fqs, o.stackParser, n, e, i, r);
      }
    };
  },
  aFc = huE;
E(), vh(), oZ();
var puE = "SpotlightBrowser",
  muE = (t = {}) => {
    const e = t.sidecarUrl || "http://localhost:8969/stream";
    return {
      name: puE,
      setup: () => {
        h_ && so.log("Using Sidecar URL", e);
      },
      processEvent: n => guE(n) ? null : n,
      afterAllSetup: n => {
        fuE(n, e);
      }
    };
  };
function fuE(t, e) {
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
var Scb = muE;
function guE(t) {
  return !!(t.type === "transaction" && t.spans && t.contexts?.trace && t.contexts.trace.op === "ui.action.click" && t.spans.some(({
    description: e
  }) => e?.includes("#sentry-spotlight")));
}
E(), vh();
function vuE() {
  return _uE() ? (h_ && Wje(() => {
    console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
  }), !0) : !1;
}
function _uE() {
  if (typeof jw.window > "u") return !1;
  const t = jw;
  if (t.nw || !(t.chrome || t.browser)?.runtime?.id) return !1;
  const n = fke(),
    i = ["chrome-extension", "moz-extension", "ms-browser-extension", "safari-web-extension"];
  return !(jw === jw.top && i.some(s => n.startsWith(`${s}://`)));
}
function kcb(t) {
  return [rpn(), E4t(), hcb(), dcb(), fcb(), aFc(), I4t(), ycb(), mcb()];
}
function buE(t = {}) {
  const e = !t.skipBrowserExtensionCheck && vuE();
  let n = t.defaultIntegrations == null ? kcb(t) : t.defaultIntegrations;
  if (t.spotlight) {
    n || (n = []);
    const r = typeof t.spotlight == "string" ? {
      sidecarUrl: t.spotlight
    } : void 0;
    n.push(Scb(r));
  }
  const i = {
    ...t,
    enabled: e ? !1 : t.enabled,
    stackParser: rAo(t.stackParser || OcE),
    integrations: TRo({
      integrations: t.integrations,
      defaultIntegrations: n
    }),
    transport: t.transport || wcE
  };
  return $Ro(ccb, i);
}
function yuE() {}
function SuE(t) {
  t();
}
E(), vh();
function kuE(t = {}) {
  const e = jw.document,
    n = e?.head || e?.body;
  if (!n) {
    h_ && so.error("[showReportDialog] Global document not defined");
    return;
  }
  const i = qb(),
    s = lh()?.getDsn();
  if (!s) {
    h_ && so.error("[showReportDialog] DSN not configured");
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
    a = jw.document.createElement("script");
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
        jw.removeEventListener("message", u);
      }
    };
    jw.addEventListener("message", u);
  }
  n.appendChild(a);
}
E(), vh(), E(), vh();
var wuE = t_,
  CuE = "ReportingObserver",
  wcb = new WeakMap(),
  TuE = (t = {}) => {
    const e = t.types || ["crash", "deprecation", "intervention"];
    function n(i) {
      if (wcb.has(lh())) for (const r of i) f8(s => {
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
      name: CuE,
      setupOnce() {
        if (!ePo()) return;
        new wuE.ReportingObserver(n, {
          buffered: !0,
          types: e
        }).observe();
      },
      setup(i) {
        wcb.set(i, !0);
      }
    };
  },
  EuE = TuE;
E(), vh(), oZ();
var IuE = "HttpClient",
  xuE = (t = {}) => {
    const e = {
      failedRequestStatusCodes: [[500, 599]],
      failedRequestTargets: [/.*/],
      ...t
    };
    return {
      name: IuE,
      setup(n) {
        FuE(n, e), BuE(n, e);
      }
    };
  },
  AuE = xuE;
function RuE(t, e, n, i, r) {
  if (Ecb(t, n.status, n.url)) {
    const s = UuE(e, i);
    let o, a, l, c;
    xcb() && ([o, l] = Ccb("Cookie", s), [a, c] = Ccb("Set-Cookie", n));
    const u = Icb({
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
function Ccb(t, e) {
  const n = DuE(e.headers);
  let i;
  try {
    const r = n[t] || n[t.toLowerCase()] || void 0;
    r && (i = Tcb(r));
  } catch {}
  return [n, i];
}
function PuE(t, e, n, i, r) {
  if (Ecb(t, e.status, e.responseURL)) {
    let s, o, a;
    if (xcb()) {
      try {
        const c = e.getResponseHeader("Set-Cookie") || e.getResponseHeader("set-cookie") || void 0;
        c && (o = Tcb(c));
      } catch {}
      try {
        a = NuE(e);
      } catch {}
      s = i;
    }
    const l = Icb({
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
function MuE(t) {
  if (t) {
    const e = t["Content-Length"] || t["content-length"];
    if (e) return parseInt(e, 10);
  }
}
function Tcb(t) {
  return t.split("; ").reduce((e, n) => {
    const [i, r] = n.split("=");
    return i && r && (e[i] = r), e;
  }, {});
}
function DuE(t) {
  const e = {};
  return t.forEach((n, i) => {
    e[i] = n;
  }), e;
}
function NuE(t) {
  const e = t.getAllResponseHeaders();
  return e ? e.split(`\r
`).reduce((n, i) => {
    const [r, s] = i.split(": ");
    return r && s && (n[r] = s), n;
  }, {}) : {};
}
function LuE(t, e) {
  return t.some(n => typeof n == "string" ? e.includes(n) : n.test(e));
}
function OuE(t, e) {
  return t.some(n => typeof n == "number" ? n === e : e >= n[0] && e <= n[1]);
}
function FuE(t, e) {
  lbr() && L4t(n => {
    if (lh() !== t) return;
    const {
        response: i,
        args: r,
        error: s,
        virtualError: o
      } = n,
      [a, l] = r;
    i && RuE(e, a, i, l, s || o);
  }, !1);
}
function BuE(t, e) {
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
      PuE(e, s, a, l, i || r);
    } catch (c) {
      h_ && so.warn("Error while extracting response event form XHR response", c);
    }
  });
}
function Ecb(t, e, n) {
  return OuE(t.failedRequestStatusCodes, e) && LuE(t.failedRequestTargets, n) && !x_r(n, lh());
}
function Icb(t) {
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
          body_size: MuE(t.responseHeaders)
        }
      }
    };
  return nZ(s, {
    type: `auto.http.client.${t.type}`,
    handled: !1
  }), s;
}
function UuE(t, e) {
  return !e && t instanceof Request || t instanceof Request && t.bodyUsed ? t : new Request(t, e);
}
function xcb() {
  const t = lh();
  return t ? !!t.getOptions().sendDefaultPii : !1;
}
E(), vh();
var lFc = t_,
  juE = 7,
  $uE = "ContextLines",
  HuE = (t = {}) => {
    const e = t.frameContextLines != null ? t.frameContextLines : juE;
    return {
      name: $uE,
      processEvent(n) {
        return GuE(n, e);
      }
    };
  },
  WuE = HuE;
function GuE(t, e) {
  const n = lFc.document,
    i = lFc.location && PJn(lFc.location.href);
  if (!n || !i) return t;
  const r = t.exception?.values;
  if (!r?.length) return t;
  const s = n.documentElement.innerHTML;
  if (!s) return t;
  const o = ["<!DOCTYPE html>", "<html>", ...s.split(`
`), "</html>"];
  return r.forEach(a => {
    const l = a.stacktrace;
    l?.frames && (l.frames = l.frames.map(c => quE(c, o, i, e)));
  }), t;
}
function quE(t, e, n, i) {
  return t.filename !== n || !t.lineno || !e.length || gAo(e, t, i), t;
}
E(), vh(), oZ();
var zuE = "GraphQLClient",
  VuE = t => ({
    name: zuE,
    setup(e) {
      KuE(e, t), YuE(e, t);
    }
  });
function KuE(t, e) {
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
      h = Rcb(i);
    if (d && h) {
      const p = Pcb(h);
      if (p) {
        const f = Acb(p);
        n.updateName(`${c} ${l} (${f})`), n.setAttribute("graphql.document", h);
      }
    }
  });
}
function YuE(t, e) {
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
        p = Rcb(i);
      if (h && o && p) {
        const f = Pcb(p);
        if (!o.graphql && f) {
          const g = Acb(f);
          o["graphql.document"] = f.query, o["graphql.operation"] = g;
        }
      }
    }
  });
}
function Acb(t) {
  const {
      query: e,
      operationName: n
    } = t,
    {
      operationName: i = n,
      operationType: r
    } = XuE(e);
  return i ? `${r} ${i}` : `${r}`;
}
function Rcb(t) {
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
function XuE(t) {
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
function Pcb(t) {
  let e;
  try {
    const n = JSON.parse(t);
    !!n.query && (e = n);
  } finally {
    return e;
  }
}
var QuE = VuE;
vh(), E(), vh(), oZ(), E();
function ZuE(t) {
  return t.split(",").some(e => e.trim().startsWith("sentry-"));
}
function Mcb(t) {
  try {
    return new URL(t, jw.location.origin).href;
  } catch {
    return;
  }
}
function JuE(t) {
  return t.entryType === "resource" && "initiatorType" in t && typeof t.nextHopProtocol == "string" && (t.initiatorType === "fetch" || t.initiatorType === "xmlhttprequest");
}
function Dcb(t) {
  try {
    return new Headers(t);
  } catch {
    return;
  }
}
var Ncb = new WeakMap(),
  cFc = new Map(),
  uFc = {
    traceFetch: !0,
    traceXHR: !0,
    enableHTTPTimings: !0,
    trackFetchStreamPerformance: !1
  };
function Lcb(t, e) {
  const {
      traceFetch: n,
      traceXHR: i,
      trackFetchStreamPerformance: r,
      shouldCreateSpanForRequest: s,
      enableHTTPTimings: o,
      tracePropagationTargets: a,
      onRequestSpanStart: l,
      onRequestSpanEnd: c
    } = {
      ...uFc,
      ...e
    },
    u = typeof s == "function" ? s : f => !0,
    d = f => edE(f, a),
    h = {},
    p = t.getOptions().propagateTraceparent;
  n && (t.addEventProcessor(f => (f.type === "transaction" && f.spans && f.spans.forEach(g => {
    if (g.op === "http.client") {
      const _ = cFc.get(g.span_id);
      _ && (g.timestamp = _ / 1e3, cFc.delete(g.span_id));
    }
  }), f)), r && tPo(f => {
    if (f.response) {
      const g = Ncb.get(f.response);
      g && f.endTimestamp && cFc.set(g, f.endTimestamp);
    }
  }), L4t(f => {
    const g = m2o(f, u, d, h, {
      propagateTraceparent: p,
      onRequestSpanEnd: c
    });
    if (f.response && f.fetchData.__span && Ncb.set(f.response, f.fetchData.__span), g) {
      const _ = Mcb(f.fetchData.url),
        b = _ ? Jge(_).host : void 0;
      g.setAttributes({
        "http.url": _,
        "server.address": b
      }), o && Ocb(g), l?.(g, {
        headers: f.headers
      });
    }
  })), i && ypn(f => {
    const g = tdE(f, u, d, h, p, c);
    g && (o && Ocb(g), l?.(g, {
      headers: Dcb(f.xhr.__sentry_xhr_v3__?.request_headers)
    }));
  });
}
function Ocb(t) {
  const {
    url: e
  } = zb(t).data;
  if (!e || typeof e != "string") return;
  const n = W_t("resource", ({
    entries: i
  }) => {
    i.forEach(r => {
      JuE(r) && r.name.endsWith(e) && (t.setAttributes(yPo(r)), setTimeout(n));
    });
  });
}
function edE(t, e) {
  const n = fke();
  if (n) {
    let i, r;
    try {
      i = new URL(t, n), r = new URL(n).origin;
    } catch {
      return !1;
    }
    const s = i.origin === r;
    return e ? kte(i.toString(), e) || s && kte(i.pathname, e) : s;
  } else {
    const i = !!t.match(/^\/(?!\/)/);
    return e ? kte(t, e) : i;
  }
}
function tdE(t, e, n, i, r, s) {
  const o = t.xhr,
    a = o?.[rve];
  if (!o || o.__sentry_own_request__ || !a) return;
  const {
      url: l,
      method: c
    } = a,
    u = dY() && e(l);
  if (t.endTimestamp && u) {
    const b = o.__sentry_xhr_span_id__;
    if (!b) return;
    const y = i[b];
    y && a.status_code !== void 0 && (f4t(y, a.status_code), y.end(), s?.(y, {
      headers: Dcb(TPo(o)),
      error: t.error
    }), delete i[b]);
    return;
  }
  const d = Mcb(l),
    h = Jge(d || l),
    p = PJn(l),
    f = !!HN(),
    g = u && f ? POe({
      name: `${c} ${p}`,
      attributes: {
        url: l,
        type: "xhr",
        "http.method": c,
        "http.url": d,
        "server.address": h?.host,
        [YE]: "auto.http.browser",
        [Ax]: "http.client",
        ...(h?.search && {
          "http.query": h?.search
        }),
        ...(h?.hash && {
          "http.fragment": h?.hash
        })
      }
    }) : new Zxe();
  o.__sentry_xhr_span_id__ = g.spanContext().spanId, i[o.__sentry_xhr_span_id__] = g, n(l) && ndE(o, dY() && f ? g : void 0, r);
  const _ = lh();
  return _ && _.emit("beforeOutgoingRequestSpan", g, t), g;
}
function ndE(t, e, n) {
  const {
    "sentry-trace": i,
    baggage: r,
    traceparent: s
  } = T4t({
    span: e,
    propagateTraceparent: n
  });
  i && idE(t, i, r, s);
}
function idE(t, e, n, i) {
  const r = t.__sentry_xhr_v3__?.request_headers;
  if (!(r?.["sentry-trace"] || !t.setRequestHeader)) try {
    if (t.setRequestHeader("sentry-trace", e), i && !r?.traceparent && t.setRequestHeader("traceparent", i), n) {
      const s = r?.baggage;
      (!s || !ZuE(s)) && t.setRequestHeader("baggage", n);
    }
  } catch {}
}
E(), vh(), oZ(), E(), vh();
function rdE() {
  jw.document ? jw.document.addEventListener("visibilitychange", () => {
    const t = HN();
    if (!t) return;
    const e = $N(t);
    if (jw.document.hidden && e) {
      const n = "cancelled",
        {
          op: i,
          status: r
        } = zb(e);
      h_ && so.log(`[Tracing] Transaction: ${n} -> since tab moved to the background, op: ${i}`), r || e.setStatus({
        code: DI,
        message: n
      }), e.setAttribute("sentry.cancellation_reason", "document.hidden"), e.end();
    }
  }) : h_ && so.warn("[Tracing] Could not set up background tab detection due to lack of global document");
}
E(), vh();
var sdE = 3600,
  Fcb = "sentry_previous_trace",
  odE = "sentry.previous_trace";
function adE(t, {
  linkPreviousTrace: e,
  consistentTraceSampling: n
}) {
  const i = e === "session-storage";
  let r = i ? udE() : void 0;
  t.on("spanStart", o => {
    if ($N(o) !== o) return;
    const a = qb().getPropagationContext();
    r = ldE(r, o, a), i && cdE(r);
  });
  let s = !0;
  n && t.on("beforeSampling", o => {
    if (!r) return;
    const a = qb(),
      l = a.getPropagationContext();
    if (s && l.parentSpanId) {
      s = !1;
      return;
    }
    a.setPropagationContext({
      ...l,
      dsc: {
        ...l.dsc,
        sample_rate: String(r.sampleRate),
        sampled: String(dFc(r.spanContext))
      },
      sampleRand: r.sampleRand
    }), o.parentSampled = dFc(r.spanContext), o.parentSampleRate = r.sampleRate, o.spanAttributes = {
      ...o.spanAttributes,
      [oJn]: r.sampleRate
    };
  });
}
function ldE(t, e, n) {
  const i = zb(e);
  function r() {
    try {
      return Number(n.dsc?.sample_rate) ?? Number(i.data?.[R_t]);
    } catch {
      return 0;
    }
  }
  const s = {
    spanContext: e.spanContext(),
    startTimestamp: i.start_timestamp,
    sampleRate: r(),
    sampleRand: n.sampleRand
  };
  if (!t) return s;
  const o = t.spanContext;
  return o.traceId === i.trace_id ? t : (Date.now() / 1e3 - t.startTimestamp <= sdE && (h_ && so.log(`Adding previous_trace ${o} link to span ${{
    op: i.op,
    ...e.spanContext()
  }}`), e.addLink({
    context: o,
    attributes: {
      [Jvr]: "previous_trace"
    }
  }), e.setAttribute(odE, `${o.traceId}-${o.spanId}-${dFc(o) ? 1 : 0}`)), s);
}
function cdE(t) {
  try {
    jw.sessionStorage.setItem(Fcb, JSON.stringify(t));
  } catch (e) {
    h_ && so.warn("Could not store previous trace in sessionStorage", e);
  }
}
function udE() {
  try {
    const t = jw.sessionStorage?.getItem(Fcb);
    return JSON.parse(t);
  } catch {
    return;
  }
}
function dFc(t) {
  return t.traceFlags === 1;
}
var ddE = "BrowserTracing",
  hdE = {
    ...y4t,
    instrumentNavigation: !0,
    instrumentPageLoad: !0,
    markBackgroundSpan: !0,
    enableLongTask: !0,
    enableLongAnimationFrame: !0,
    enableInp: !0,
    enableElementTiming: !0,
    ignoreResourceSpans: [],
    ignorePerformanceApiSpans: [],
    detectRedirects: !0,
    linkPreviousTrace: "in-memory",
    consistentTraceSampling: !1,
    enableReportPageLoaded: !1,
    _experiments: {},
    ...uFc
  },
  pdE = (t = {}) => {
    const e = {
        name: void 0,
        source: void 0
      },
      n = jw.document,
      {
        enableInp: i,
        enableElementTiming: r,
        enableLongTask: s,
        enableLongAnimationFrame: o,
        _experiments: {
          enableInteractions: a,
          enableStandaloneClsSpans: l,
          enableStandaloneLcpSpans: c
        },
        beforeStartSpan: u,
        idleTimeout: d,
        finalTimeout: h,
        childSpanTimeout: p,
        markBackgroundSpan: f,
        traceFetch: g,
        traceXHR: _,
        trackFetchStreamPerformance: b,
        shouldCreateSpanForRequest: y,
        enableHTTPTimings: S,
        ignoreResourceSpans: k,
        ignorePerformanceApiSpans: w,
        instrumentPageLoad: T,
        instrumentNavigation: I,
        detectRedirects: A,
        linkPreviousTrace: P,
        consistentTraceSampling: M,
        enableReportPageLoaded: N,
        onRequestSpanStart: O,
        onRequestSpanEnd: U
      } = {
        ...hdE,
        ...t
      };
    let j, $, H;
    function W(z, K, G = !0) {
      const Y = K.op === "pageload",
        Q = K.name,
        X = u ? u(K) : K,
        ee = X.attributes || {};
      if (Q !== X.name && (ee[tF] = "custom", X.attributes = ee), !G) {
        const re = zje();
        POe({
          ...X,
          startTime: re
        }).end(re);
        return;
      }
      e.name = X.name, e.source = ee[tF];
      const te = SJn(X, {
        idleTimeout: d,
        finalTimeout: h,
        childSpanTimeout: p,
        disableAutoFinish: Y,
        beforeSpanEnd: re => {
          j?.(), Mhd(re, {
            recordClsOnPageloadSpan: !l,
            recordLcpOnPageloadSpan: !c,
            ignoreResourceSpans: k,
            ignorePerformanceApiSpans: w
          }), Hcb(z, void 0);
          const se = qb(),
            oe = se.getPropagationContext();
          se.setPropagationContext({
            ...oe,
            traceId: te.spanContext().traceId,
            sampled: Kje(te),
            dsc: yke(re)
          }), Y && (H = void 0);
        },
        trimIdleSpanEndTimestamp: !N
      });
      Y && N && (H = te), Hcb(z, te);
      function ie() {
        n && ["interactive", "complete"].includes(n.readyState) && z.emit("idleSpanEnableAutoFinish", te);
      }
      Y && !N && n && (n.addEventListener("readystatechange", () => {
        ie();
      }), ie());
    }
    return {
      name: ddE,
      setup(z) {
        if (gJn(), j = xhd({
          recordClsStandaloneSpans: l || !1,
          recordLcpStandaloneSpans: c || !1,
          client: z
        }), i && Chd(), r && Nhd(), o && t_.PerformanceObserver && PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.includes("long-animation-frame") ? Rhd() : s && Ahd(), a && Phd(), A && n) {
          const G = () => {
            $ = R3();
          };
          addEventListener("click", G, {
            capture: !0
          }), addEventListener("keydown", G, {
            capture: !0,
            passive: !0
          });
        }
        function K() {
          const G = sqi(z);
          G && !zb(G).timestamp && (h_ && so.log(`[Tracing] Finishing current active span with op: ${zb(G).op}`), G.setAttribute(Vje, "cancelled"), G.end());
        }
        z.on("startNavigationSpan", (G, Y) => {
          if (lh() !== z) return;
          if (Y?.isRedirect) {
            h_ && so.warn("[Tracing] Detected redirect, navigation span will not be the root span, but a child span."), W(z, {
              op: "navigation.redirect",
              ...G
            }, !1);
            return;
          }
          $ = void 0, K(), sM().setPropagationContext({
            traceId: vke(),
            sampleRand: Math.random(),
            propagationSpanId: dY() ? void 0 : _ke()
          });
          const Q = qb();
          Q.setPropagationContext({
            traceId: vke(),
            sampleRand: Math.random(),
            propagationSpanId: dY() ? void 0 : _ke()
          }), Q.setSDKProcessingMetadata({
            normalizedRequest: void 0
          }), W(z, {
            op: "navigation",
            ...G,
            parentSpan: null,
            forceTransaction: !0
          });
        }), z.on("startPageLoadSpan", (G, Y = {}) => {
          if (lh() !== z) return;
          K();
          const Q = Y.sentryTrace || jcb("sentry-trace"),
            X = Y.baggage || jcb("baggage"),
            ee = t_r(Q, X),
            te = qb();
          te.setPropagationContext(ee), dY() || (te.getPropagationContext().propagationSpanId = _ke()), te.setSDKProcessingMetadata({
            normalizedRequest: tFc()
          }), W(z, {
            op: "pageload",
            ...G
          });
        }), z.on("endPageloadSpan", () => {
          N && H && (H.setAttribute(Vje, "reportPageLoaded"), H.end());
        });
      },
      afterAllSetup(z) {
        let K = fke();
        if (P !== "off" && adE(z, {
          linkPreviousTrace: P,
          consistentTraceSampling: M
        }), jw.location) {
          if (T) {
            const G = az();
            Bcb(z, {
              name: jw.location.pathname,
              startTime: G ? G / 1e3 : void 0,
              attributes: {
                [tF]: "url",
                [YE]: "auto.pageload.browser"
              }
            });
          }
          I && j4t(({
            to: G,
            from: Y
          }) => {
            if (Y === void 0 && K?.indexOf(G) !== -1) {
              K = void 0;
              return;
            }
            K = void 0;
            const Q = npn(G),
              X = sqi(z),
              ee = X && A && fdE(X, $);
            Ucb(z, {
              name: Q?.pathname || jw.location.pathname,
              attributes: {
                [tF]: "url",
                [YE]: "auto.navigation.browser"
              }
            }, {
              url: G,
              isRedirect: ee
            });
          });
        }
        f && rdE(), a && mdE(z, d, h, p, e), i && Thd(), Lcb(z, {
          traceFetch: g,
          traceXHR: _,
          trackFetchStreamPerformance: b,
          tracePropagationTargets: z.getOptions().tracePropagationTargets,
          shouldCreateSpanForRequest: y,
          enableHTTPTimings: S,
          onRequestSpanStart: O,
          onRequestSpanEnd: U
        });
      }
    };
  };
function Bcb(t, e, n) {
  t.emit("startPageLoadSpan", e, n), qb().setTransactionName(e.name);
  const i = sqi(t);
  return i && t.emit("afterStartPageLoadSpan", i), i;
}
function Ucb(t, e, n) {
  const {
    url: i,
    isRedirect: r
  } = n || {};
  t.emit("beforeStartNavigationSpan", e, {
    isRedirect: r
  }), t.emit("startNavigationSpan", e, {
    isRedirect: r
  });
  const s = qb();
  return s.setTransactionName(e.name), i && !r && s.setSDKProcessingMetadata({
    normalizedRequest: {
      ...tFc(),
      url: i
    }
  }), sqi(t);
}
function jcb(t) {
  return jw.document?.querySelector(`meta[name=${t}]`)?.getAttribute("content") || void 0;
}
function mdE(t, e, n, i, r) {
  const s = jw.document;
  let o;
  const a = () => {
    const l = "ui.action.click",
      c = sqi(t);
    if (c) {
      const u = zb(c).op;
      if (["navigation", "pageload"].includes(u)) {
        h_ && so.warn(`[Tracing] Did not create ${l} span because a pageload or navigation span is in progress.`);
        return;
      }
    }
    if (o && (o.setAttribute(Vje, "interactionInterrupted"), o.end(), o = void 0), !r.name) {
      h_ && so.warn(`[Tracing] Did not create ${l} transaction because _latestRouteName is missing.`);
      return;
    }
    o = SJn({
      name: r.name,
      op: l,
      attributes: {
        [tF]: r.source || "url"
      }
    }, {
      idleTimeout: e,
      finalTimeout: n,
      childSpanTimeout: i
    });
  };
  s && addEventListener("click", a, {
    capture: !0
  });
}
var $cb = "_sentry_idleSpan";
function sqi(t) {
  return t[$cb];
}
function Hcb(t, e) {
  tZ(t, $cb, e);
}
var Wcb = 1.5;
function fdE(t, e) {
  const n = zb(t),
    i = zje(),
    r = n.start_timestamp;
  return !(i - r > Wcb || e && i - e <= Wcb);
}
E(), vh();
function gdE(t = lh()) {
  t?.emit("endPageloadSpan");
}
E(), vh();
function vdE(t) {
  const e = HN();
  if (e === t) return;
  const n = qb();
  t.end = new Proxy(t.end, {
    apply(i, r, s) {
      return Qxe(n, e), Reflect.apply(i, r, s);
    }
  }), Qxe(n, t);
}
vh(), E(), vh(), E(), vh(), E(), vh(), E(), vh();
var Gcb = 1e6,
  _dE = "window" in t_ && t_.window === t_ && typeof importScripts > "u",
  qDt = String(0),
  vqs = _dE ? "main" : "worker",
  _qs = jw.navigator,
  qcb = "",
  zcb = "",
  Vcb = "",
  hFc = _qs?.userAgent || "",
  Kcb = "",
  bdE = _qs?.language || _qs?.languages?.[0] || "";
function ydE(t) {
  return typeof t == "object" && t !== null && "getHighEntropyValues" in t;
}
var Ycb = _qs?.userAgentData;
ydE(Ycb) && Ycb.getHighEntropyValues(["architecture", "model", "platform", "platformVersion", "fullVersionList"]).then(t => {
  if (qcb = t.platform || "", Vcb = t.architecture || "", Kcb = t.model || "", zcb = t.platformVersion || "", t.fullVersionList?.length) {
    const e = t.fullVersionList[t.fullVersionList.length - 1];
    hFc = `${e.brand} ${e.version}`;
  }
}).catch(t => {});
function SdE(t) {
  return !("thread_metadata" in t);
}
function kdE(t) {
  return SdE(t) ? xdE(t) : t;
}
function wdE(t) {
  const e = t.contexts?.trace?.trace_id;
  return typeof e == "string" && e.length !== 32 && h_ && so.log(`[Profiling] Invalid traceId: ${e} on profiled event`), typeof e != "string" ? "" : e;
}
function CdE(t, e, n, i) {
  if (i.type !== "transaction") throw new TypeError("Profiling events may only be attached to transactions, this should never occur.");
  if (n == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${n} instead.`);
  const r = wdE(i),
    s = kdE(n),
    o = e || (typeof i.start_timestamp == "number" ? i.start_timestamp * 1e3 : R3() * 1e3),
    a = typeof i.timestamp == "number" ? i.timestamp * 1e3 : R3() * 1e3;
  return {
    event_id: t,
    timestamp: new Date(o).toISOString(),
    platform: "javascript",
    version: "1",
    release: i.release || "",
    environment: i.environment || v4t,
    runtime: {
      name: "javascript",
      version: jw.navigator.userAgent
    },
    os: {
      name: qcb,
      version: zcb,
      build_number: hFc
    },
    device: {
      locale: bdE,
      model: Kcb,
      manufacturer: hFc,
      architecture: Vcb,
      is_emulator: !1
    },
    debug_meta: {
      images: Qcb(n.resources)
    },
    profile: s,
    transactions: [{
      name: i.transaction || "",
      id: i.event_id || rM(),
      trace_id: r,
      active_thread_id: qDt,
      relative_start_ns: "0",
      relative_end_ns: ((a - o) * 1e6).toFixed(0)
    }]
  };
}
function TdE(t, e, n) {
  if (t == null) throw new TypeError(`Cannot construct profiling event envelope without a valid profile. Got ${t} instead.`);
  const i = IdE(t),
    r = e.getOptions(),
    s = e.getSdkMetadata?.()?.sdk;
  return {
    chunk_id: rM(),
    client_sdk: {
      name: s?.name ?? "sentry.javascript.browser",
      version: s?.version ?? "0.0.0"
    },
    profiler_id: n || rM(),
    platform: "javascript",
    version: "2",
    release: r.release ?? "",
    environment: r.environment ?? "production",
    debug_meta: {
      images: Qcb(t.resources)
    },
    profile: i
  };
}
function EdE(t) {
  try {
    if (!t || typeof t != "object") return {
      reason: "chunk is not an object"
    };
    const e = i => typeof i == "string" && /^[a-f0-9]{32}$/.test(i);
    if (!e(t.profiler_id)) return {
      reason: "missing or invalid profiler_id"
    };
    if (!e(t.chunk_id)) return {
      reason: "missing or invalid chunk_id"
    };
    if (!t.client_sdk) return {
      reason: "missing client_sdk metadata"
    };
    const n = t.profile;
    return n ? !Array.isArray(n.frames) || !n.frames.length ? {
      reason: "profile has no frames"
    } : !Array.isArray(n.stacks) || !n.stacks.length ? {
      reason: "profile has no stacks"
    } : !Array.isArray(n.samples) || !n.samples.length ? {
      reason: "profile has no samples"
    } : {
      valid: !0
    } : {
      reason: "missing profile data"
    };
  } catch (e) {
    return {
      reason: `unknown validation error: ${e}`
    };
  }
}
function IdE(t) {
  const e = [];
  for (let a = 0; a < t.frames.length; a++) {
    const l = t.frames[a];
    l && (e[a] = {
      function: l.name,
      abs_path: typeof l.resourceId == "number" ? t.resources[l.resourceId] : void 0,
      lineno: l.line,
      colno: l.column
    });
  }
  const n = [];
  for (let a = 0; a < t.stacks.length; a++) {
    const l = t.stacks[a];
    if (!l) continue;
    const c = [];
    let u = l;
    for (; u;) c.push(u.frameId), u = u.parentId === void 0 ? void 0 : t.stacks[u.parentId];
    n[a] = c;
  }
  const i = az(),
    r = typeof performance.timeOrigin == "number" ? performance.timeOrigin : i || 0,
    s = r - (i || r),
    o = [];
  for (let a = 0; a < t.samples.length; a++) {
    const l = t.samples[a];
    if (!l) continue;
    const c = (r + (l.timestamp - s)) / 1e3;
    o[a] = {
      stack_id: l.stackId ?? 0,
      thread_id: qDt,
      timestamp: c
    };
  }
  return {
    frames: e,
    stacks: n,
    samples: o,
    thread_metadata: {
      [qDt]: {
        name: vqs
      }
    }
  };
}
function Xcb(t) {
  return zb(t).op === "pageload";
}
function xdE(t) {
  let e,
    n = 0;
  const i = {
      samples: [],
      stacks: [],
      frames: [],
      thread_metadata: {
        [qDt]: {
          name: vqs
        }
      }
    },
    r = t.samples[0];
  if (!r) return i;
  const s = r.timestamp,
    o = az(),
    a = typeof performance.timeOrigin == "number" ? performance.timeOrigin : o || 0,
    l = a - (o || a);
  return t.samples.forEach((c, u) => {
    if (c.stackId === void 0) {
      e === void 0 && (e = n, i.stacks[e] = [], n++), i.samples[u] = {
        elapsed_since_start_ns: ((c.timestamp + l - s) * Gcb).toFixed(0),
        stack_id: e,
        thread_id: qDt
      };
      return;
    }
    let d = t.stacks[c.stackId];
    const h = [];
    for (; d;) {
      h.push(d.frameId);
      const f = t.frames[d.frameId];
      f && i.frames[d.frameId] === void 0 && (i.frames[d.frameId] = {
        function: f.name,
        abs_path: typeof f.resourceId == "number" ? t.resources[f.resourceId] : void 0,
        lineno: f.line,
        colno: f.column
      }), d = d.parentId === void 0 ? void 0 : t.stacks[d.parentId];
    }
    const p = {
      elapsed_since_start_ns: ((c.timestamp + l - s) * Gcb).toFixed(0),
      stack_id: n,
      thread_id: qDt
    };
    i.stacks[n] = h, i.samples[u] = p, n++;
  }), i;
}
function AdE(t, e) {
  if (!e.length) return t;
  for (const n of e) t[1].push([{
    type: "profile"
  }, n]);
  return t;
}
function RdE(t) {
  const e = [];
  return Yje(t, (n, i) => {
    if (i === "transaction") for (let r = 1; r < n.length; r++) n[r]?.contexts?.profile?.profile_id && e.push(n[r]);
  }), e;
}
function Qcb(t) {
  const i = lh()?.getOptions()?.stackParser;
  return i ? hRo(i, t) : [];
}
function Zcb(t) {
  return typeof t != "number" && typeof t != "boolean" || typeof t == "number" && isNaN(t) ? (h_ && so.warn(`[Profiling] Invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(t)} of type ${JSON.stringify(typeof t)}.`), !1) : t === !0 || t === !1 ? !0 : t < 0 || t > 1 ? (h_ && so.warn(`[Profiling] Invalid sample rate. Sample rate must be between 0 and 1. Got ${t}.`), !1) : !0;
}
function PdE(t) {
  return t.samples.length < 2 ? (h_ && so.log("[Profiling] Discarding profile because it contains less than 2 samples"), !1) : t.frames.length ? !0 : (h_ && so.log("[Profiling] Discarding profile because it contains no frames"), !1);
}
var pFc = !1,
  Jcb = 3e4;
function MdE(t) {
  return typeof t == "function";
}
function eub() {
  const t = jw.Profiler;
  if (!MdE(t)) {
    h_ && so.log("[Profiling] Profiling is not supported by this browser, Profiler interface missing on window object.");
    return;
  }
  const e = 10,
    n = Math.floor(Jcb / e);
  try {
    return new t({
      sampleInterval: e,
      maxBufferSize: n
    });
  } catch {
    h_ && (so.log("[Profiling] Failed to initialize the Profiling constructor, this is likely due to a missing 'Document-Policy': 'js-profiling' header."), so.log("[Profiling] Disabling profiling for current user session.")), pFc = !0;
  }
}