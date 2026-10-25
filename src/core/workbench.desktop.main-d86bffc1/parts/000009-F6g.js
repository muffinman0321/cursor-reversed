function F6g(e, t, n, i, r, s) {
  if (O6g(t) || ["mark", "measure"].includes(t.entryType) && mV(t.name, s)) return;
  const o = nFt(!1),
    a = _5(o ? o.requestStart : 0),
    c = r + Math.max(n, a),
    l = r + n,
    u = l + i,
    h = {
      [VC]: "auto.resource.browser.metrics"
    };
  c !== l && (h["sentry.browser.measure_happened_before_request"] = !0, h["sentry.browser.measure_start_time"] = c), B6g(h, t), c <= u && LKe(e, c, u, {
    name: t.name,
    op: t.entryType,
    attributes: h
  });
}
function B6g(e, t) {
  try {
    const n = t.detail;
    if (!n) return;
    if (typeof n == "object") {
      for (const [i, r] of Object.entries(n)) if (r && Gle(r)) e[`sentry.browser.measure.detail.${i}`] = r;else if (r !== void 0) try {
        e[`sentry.browser.measure.detail.${i}`] = JSON.stringify(r);
      } catch {}
      return;
    }
    if (Gle(n)) {
      e["sentry.browser.measure.detail"] = n;
      return;
    }
    try {
      e["sentry.browser.measure.detail"] = JSON.stringify(n);
    } catch {}
  } catch {}
}
function U6g(e, t, n) {
  ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach(i => {
    Obi(e, t, i, n);
  }), Obi(e, t, "secureConnection", n, "TLS/SSL"), Obi(e, t, "fetch", n, "cache"), Obi(e, t, "domainLookup", n, "DNS"), H6g(e, t, n);
}
function Obi(e, t, n, i, r = n) {
  const s = $6g(n),
    o = t[s],
    a = t[`${n}Start`];
  !a || !o || LKe(e, i + _5(a), i + _5(o), {
    op: `browser.${r}`,
    name: t.name,
    attributes: {
      [VC]: "auto.ui.browser.metrics",
      ...(n === "redirect" && t.redirectCount != null ? {
        "http.redirect_count": t.redirectCount
      } : {})
    }
  });
}
function $6g(e) {
  return e === "secureConnection" ? "connectEnd" : e === "fetch" ? "domainLookupStart" : `${e}End`;
}
function H6g(e, t, n) {
  const i = n + _5(t.requestStart),
    r = n + _5(t.responseEnd),
    s = n + _5(t.responseStart);
  t.responseEnd && (LKe(e, i, r, {
    op: "browser.request",
    name: t.name,
    attributes: {
      [VC]: "auto.ui.browser.metrics"
    }
  }), LKe(e, s, r, {
    op: "browser.response",
    name: t.name,
    attributes: {
      [VC]: "auto.ui.browser.metrics"
    }
  }));
}
function W6g(e, t, n, i, r, s, o) {
  if (t.initiatorType === "xmlhttprequest" || t.initiatorType === "fetch") return;
  const a = t.initiatorType ? `resource.${t.initiatorType}` : "resource.other";
  if (o?.includes(a)) return;
  const c = {
      [VC]: "auto.resource.browser.metrics"
    },
    l = Pre(n);
  l.protocol && (c["url.scheme"] = l.protocol.split(":").pop()), l.host && (c["server.address"] = l.host), c["url.same_origin"] = n.includes(yy.location.origin), V6g(t, c, [["responseStatus", "http.response.status_code"], ["transferSize", "http.response_transfer_size"], ["encodedBodySize", "http.response_content_length"], ["decodedBodySize", "http.decoded_response_content_length"], ["renderBlockingStatus", "resource.render_blocking_status"], ["deliveryType", "http.response_delivery_type"]]);
  const u = {
      ...c,
      ...Res(t)
    },
    h = s + i,
    p = h + r;
  LKe(e, h, p, {
    name: n.replace(yy.location.origin, ""),
    op: a,
    attributes: u
  });
}
function G6g(e) {
  const t = yy.navigator;
  if (!t) return;
  const n = t.connection;
  n && (n.effectiveType && e.setAttribute("effectiveConnectionType", n.effectiveType), n.type && e.setAttribute("connectionType", n.type), xes(n.rtt) && (Rfe["connection.rtt"] = {
    value: n.rtt,
    unit: "millisecond"
  })), xes(t.deviceMemory) && e.setAttribute("deviceMemory", `${t.deviceMemory} GB`), xes(t.hardwareConcurrency) && e.setAttribute("hardwareConcurrency", String(t.hardwareConcurrency));
}
function j6g(e, t) {
  Fre && t.recordLcpOnPageloadSpan && (Fre.element && e.setAttribute("lcp.element", cY(Fre.element)), Fre.id && e.setAttribute("lcp.id", Fre.id), Fre.url && e.setAttribute("lcp.url", Fre.url.trim().slice(0, 200)), Fre.loadTime != null && e.setAttribute("lcp.loadTime", Fre.loadTime), Fre.renderTime != null && e.setAttribute("lcp.renderTime", Fre.renderTime), e.setAttribute("lcp.size", Fre.size)), Fbi?.sources && t.recordClsOnPageloadSpan && Fbi.sources.forEach((n, i) => e.setAttribute(`cls.source.${i + 1}`, cY(n.node)));
}
function V6g(e, t, n) {
  n.forEach(([i, r]) => {
    const s = e[i];
    s != null && (typeof s == "number" && s < H9c || typeof s == "string") && (t[r] = s);
  });
}
function q6g(e) {
  const t = nFt(!1);
  if (!t) return;
  const {
    responseStart: n,
    requestStart: i
  } = t;
  i <= n && (e["ttfb.requestTime"] = {
    value: n - i,
    unit: "millisecond"
  });
}
var H9c,
  Mes,
  Rfe,
  Fre,
  Fbi,
  z6g = W({
    "browserMetrics.js"() {
      "use strict";

      I(), Xu(), lY(), E6g(), cFt(), A6g(), M9c(), Wmt(), iFt(), Tbi(), bes(), D6g(), H9c = 2147483647, Mes = 0, Rfe = {};
    }
  });
function W9c() {
  return Tvn() && wU() ? PKe("element", G9c) : () => {};
}
var G9c,
  K6g = W({
    "elementTiming.js"() {
      "use strict";

      I(), Xu(), cFt(), Wmt(), G9c = ({
        entries: e
      }) => {
        const t = bM(),
          n = t ? _M(t) : void 0,
          i = n ? nv(n).description : tv().getScopeData().transactionName;
        e.forEach(r => {
          const s = r;
          if (!s.identifier) return;
          const o = s.name,
            a = s.renderTime,
            c = s.loadTime,
            [l, u] = c ? [_5(c), "load-time"] : a ? [_5(a), "render-time"] : [rR(), "entry-emission"],
            h = o === "image-paint" ? _5(Math.max(0, (a ?? 0) - (c ?? 0))) : 0,
            p = {
              [VC]: "auto.ui.browser.elementtiming",
              [r1]: "ui.elementtiming",
              [JL]: "component",
              "sentry.span_start_time_source": u,
              "sentry.transaction_name": i,
              "element.id": s.id,
              "element.type": s.element?.tagName?.toLowerCase() || "unknown",
              "element.size": s.naturalWidth && s.naturalHeight ? `${s.naturalWidth}x${s.naturalHeight}` : void 0,
              "element.render_time": a,
              "element.load_time": c,
              "element.url": s.url || void 0,
              "element.identifier": s.identifier,
              "element.paint_type": o
            };
          B5e({
            name: `element[${s.identifier}]`,
            attributes: p,
            startTime: l,
            onlyIfParent: !0
          }, g => {
            g.end(l + h);
          });
        });
      };
    }
  });
function Des(e) {
  N5e("dom", e), O5e("dom", Y6g);
}
function Y6g() {
  if (!yy.document) return;
  const e = Wle.bind(null, "dom"),
    t = j9c(e, !0);
  yy.document.addEventListener("click", t, !1), yy.document.addEventListener("keypress", t, !1), ["EventTarget", "Node"].forEach(n => {
    const r = yy[n]?.prototype;
    r?.hasOwnProperty?.("addEventListener") && (dA(r, "addEventListener", function (s) {
      return function (o, a, c) {
        if (o === "click" || o == "keypress") try {
          const l = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {},
            u = l[o] = l[o] || {
              refCount: 0
            };
          if (!u.handler) {
            const h = j9c(e);
            u.handler = h, s.call(this, o, h, c);
          }
          u.refCount++;
        } catch {}
        return s.call(this, o, a, c);
      };
    }), dA(r, "removeEventListener", function (s) {
      return function (o, a, c) {
        if (o === "click" || o == "keypress") try {
          const l = this.__sentry_instrumentation_handlers__ || {},
            u = l[o];
          u && (u.refCount--, u.refCount <= 0 && (s.call(this, o, u.handler, c), u.handler = void 0, delete l[o]), Object.keys(l).length === 0 && delete this.__sentry_instrumentation_handlers__);
        } catch {}
        return s.call(this, o, a, c);
      };
    }));
  });
}
function X6g(e) {
  if (e.type !== Pes) return !1;
  try {
    if (!e.target || e.target._sentryId !== Les) return !1;
  } catch {}
  return !0;
}
function Z6g(e, t) {
  return e !== "keypress" ? !1 : t?.tagName ? !(t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable) : !0;
}
function j9c(e, t = !1) {
  return n => {
    if (!n || n._sentryCaptured) return;
    const i = Q6g(n);
    if (Z6g(n.type, i)) return;
    EW(n, "_sentryCaptured", !0), i && !i._sentryId && EW(i, "_sentryId", gx());
    const r = n.type === "keypress" ? "input" : n.type;
    X6g(n) || (e({
      event: n,
      name: r,
      global: t
    }), Pes = n.type, Les = i ? i._sentryId : void 0), clearTimeout(q9c), q9c = yy.setTimeout(() => {
      Les = void 0, Pes = void 0;
    }, V9c);
  };
}
function Q6g(e) {
  try {
    return e.target;
  } catch {
    return null;
  }
}
var V9c,
  q9c,
  Pes,
  Les,
  J6g = W({
    "dom.js"() {
      "use strict";

      I(), Xu(), lY(), V9c = 1e3;
    }
  });
function jmt(e) {
  const t = "history";
  N5e(t, e), O5e(t, e4g);
}
function e4g() {
  if (yy.addEventListener("popstate", () => {
    const t = yy.location.href,
      n = Bbi;
    if (Bbi = t, n === t) return;
    Wle("history", {
      from: n,
      to: t
    });
  }), !N5c()) return;
  function e(t) {
    return function (...n) {
      const i = n.length > 2 ? n[2] : void 0;
      if (i) {
        const r = Bbi,
          s = t4g(String(i));
        if (Bbi = s, r === s) return t.apply(this, n);
        Wle("history", {
          from: r,
          to: s
        });
      }
      return t.apply(this, n);
    };
  }
  dA(yy.history, "pushState", e), dA(yy.history, "replaceState", e);
}
function t4g(e) {
  try {
    return new URL(e, yy.location.origin).toString();
  } catch {
    return e;
  }
}
var Bbi,
  n4g = W({
    "history.js"() {
      "use strict";

      I(), Xu(), lY();
    }
  });
function Ivn(e) {
  const t = Avn[e];
  if (t) return t;
  let n = yy[e];
  if (kbi(n)) return Avn[e] = n.bind(yy);
  const i = yy.document;
  if (i && typeof i.createElement == "function") try {
    const r = i.createElement("iframe");
    r.hidden = !0, i.head.appendChild(r);
    const s = r.contentWindow;
    s?.[e] && (n = s[e]), i.head.removeChild(r);
  } catch (r) {
    DKe && Jr.warn(`Could not create sandbox iframe for ${e} check, bailing to window.${e}: `, r);
  }
  return n && (Avn[e] = n.bind(yy));
}
function z9c(e) {
  Avn[e] = void 0;
}
function xvn(...e) {
  return Ivn("setTimeout")(...e);
}
var Avn,
  i4g = W({
    "getNativeImplementation.js"() {
      "use strict";

      I(), Xu(), vvn(), lY(), Avn = {};
    }
  });
function lFt(e) {
  N5e("xhr", e), O5e("xhr", r4g);
}
function r4g() {
  if (!yy.XMLHttpRequest) return;
  const e = XMLHttpRequest.prototype;
  e.open = new Proxy(e.open, {
    apply(t, n, i) {
      const r = new Error(),
        s = rR() * 1e3,
        o = XJ(i[0]) ? i[0].toUpperCase() : void 0,
        a = s4g(i[1]);
      if (!o || !a) return t.apply(n, i);
      n[Bre] = {
        method: o,
        url: a,
        request_headers: {}
      }, o === "POST" && a.match(/sentry_key/) && (n.__sentry_own_request__ = !0);
      const c = () => {
        const l = n[Bre];
        if (l && n.readyState === 4) {
          try {
            l.status_code = n.status;
          } catch {}
          const u = {
            endTimestamp: rR() * 1e3,
            startTimestamp: s,
            xhr: n,
            virtualError: r
          };
          Wle("xhr", u);
        }
      };
      return "onreadystatechange" in n && typeof n.onreadystatechange == "function" ? n.onreadystatechange = new Proxy(n.onreadystatechange, {
        apply(l, u, h) {
          return c(), l.apply(u, h);
        }
      }) : n.addEventListener("readystatechange", c), n.setRequestHeader = new Proxy(n.setRequestHeader, {
        apply(l, u, h) {
          const [p, g] = h,
            f = u[Bre];
          return f && XJ(p) && XJ(g) && (f.request_headers[p.toLowerCase()] = g), l.apply(u, h);
        }
      }), t.apply(n, i);
    }
  }), e.send = new Proxy(e.send, {
    apply(t, n, i) {
      const r = n[Bre];
      if (!r) return t.apply(n, i);
      i[0] !== void 0 && (r.body = i[0]);
      const s = {
        startTimestamp: rR() * 1e3,
        xhr: n
      };
      return Wle("xhr", s), t.apply(n, i);
    }
  });
}
function s4g(e) {
  if (XJ(e)) return e;
  try {
    return e.toString();
  } catch {}
}
var Bre,
  o4g = W({
    "xhr.js"() {
      "use strict";

      I(), Xu(), lY(), Bre = "__sentry_xhr_v3__";
    }
  });
function K9c(e) {
  return new URLSearchParams(e).toString();
}
function uFt(e, t = Jr) {
  try {
    if (typeof e == "string") return [e];
    if (e instanceof URLSearchParams) return [e.toString()];
    if (e instanceof FormData) return [K9c(e)];
    if (!e) return [void 0];
  } catch (n) {
    return DKe && t.error(n, "Failed to serialize body", e), [void 0, "BODY_PARSE_ERROR"];
  }
  return DKe && t.log("Skipping network body because of body type", e), [void 0, "UNPARSEABLE_BODY_TYPE"];
}
function Ubi(e = []) {
  if (!(e.length !== 2 || typeof e[1] != "object")) return e[1].body;
}
function Nes(e) {
  let t;
  try {
    t = e.getAllResponseHeaders();
  } catch (n) {
    return DKe && Jr.error(n, "Failed to get xhr response headers", e), {};
  }
  return t ? t.split(`\r
`).reduce((n, i) => {
    const [r, s] = i.split(": ");
    return s && (n[r.toLowerCase()] = s), n;
  }, {}) : {};
}
var a4g = W({
    "networkUtils.js"() {
      "use strict";

      I(), Xu(), vvn();
    }
  }),
  MW = W({
    "index.js"() {
      "use strict";

      I(), cFt(), z6g(), K6g(), Wmt(), J6g(), n4g(), i4g(), o4g(), a4g(), M9c();
    }
  });
function Y9c(e, t) {
  const n = e;
  typeof n.vscodeWindowId != "number" && Object.defineProperty(n, "vscodeWindowId", {
    get: () => t
  });
}
function eee(e) {
  return e === rn ? !1 : typeof e?.vscodeWindowId == "number";
}
function Mfe(e, t = 0) {
  const n = e.vscodeWindowId;
  return typeof n == "number" ? n : t;
}
var rn,
  ro = W({
    "window.js"() {
      "use strict";

      I(), rn = window;
    }
  });
function dFt(e, t) {
  const n = Object.create(null);
  for (const i of e) {
    const r = t(i);
    let s = n[r];
    s || (s = n[r] = []), s.push(i);
  }
  return n;
}
function Rvn(e, t) {
  const n = [],
    i = [];
  for (const r of e) t.has(r) || n.push(r);
  for (const r of t) e.has(r) || i.push(r);
  return {
    removed: n,
    added: i
  };
}
function Oes(e, t) {
  const n = [],
    i = [];
  for (const [r, s] of e) t.has(r) || n.push(s);
  for (const [r, s] of t) e.has(r) || i.push(s);
  return {
    removed: n,
    added: i
  };
}
function c4g(e, t) {
  const n = new Set();
  for (const i of t) e.has(i) && n.add(i);
  return n;
}
var X9c,
  Z9c,
  Q9c,
  Dfe = W({
    "collections.js"() {
      "use strict";

      I(), Q9c = class {
        constructor(e, t) {
          this.toKey = t, this._map = new Map(), this[X9c] = "SetWithKey";
          for (const n of e) this.add(n);
        }
        get size() {
          return this._map.size;
        }
        add(e) {
          const t = this.toKey(e);
          return this._map.set(t, e), this;
        }
        delete(e) {
          return this._map.delete(this.toKey(e));
        }
        has(e) {
          return this._map.has(this.toKey(e));
        }
        *entries() {
          for (const e of this._map.values()) yield [e, e];
        }
        keys() {
          return this.values();
        }
        *values() {
          for (const e of this._map.values()) yield e;
        }
        clear() {
          this._map.clear();
        }
        forEach(e, t) {
          this._map.forEach(n => e.call(t, n, n, this));
        }
        [(Z9c = Symbol.iterator, X9c = Symbol.toStringTag, Z9c)]() {
          return this.values();
        }
      };
    }
  });
function l4g(e) {
  Vmt.setUnexpectedErrorHandler(e);
}
function Mvn(e) {
  Vmt.onUnexpectedError(e);
}
function Vr(e) {
  Ia(e) || Vmt.onUnexpectedError(e);
}
function s1(e) {
  Ia(e) || Vmt.onUnexpectedExternalError(e);
}
function $bi(e) {
  if (e instanceof Error) {
    const {
        name: t,
        message: n,
        cause: i
      } = e,
      r = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: t,
      message: n,
      stack: r,
      noTelemetry: $T.isErrorNoTelemetry(e),
      cause: i ? $bi(i) : void 0,
      code: e.code
    };
  }
  return e;
}
function hFt(e) {
  let t;
  return e.noTelemetry ? t = new $T() : (t = new Error(), t.name = e.name), t.message = e.message, t.stack = e.stack, e.code && (t.code = e.code), e.cause && (t.cause = hFt(e.cause)), t;
}
function Ia(e) {
  return e instanceof Ml ? !0 : e instanceof Error && e.name === Dvn && e.message === Dvn;
}
function Pfe() {
  const e = new Error(Dvn);
  return e.name = e.message, e;
}
function RCe(e) {
  return new DOMException(e, "AbortError");
}
function C_(e) {
  return e ? new Error(`Illegal argument: ${e}`) : new Error("Illegal argument");
}
function Fes(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
function Wm(e) {
  return e ? e.message ? e.message : e.stack ? e.stack.split(`
`)[0] : String(e) : "Error";
}
function Bes(e) {
  let t = e;
  for (; t;) {
    if (t instanceof DOMException && t.name === "TimeoutError") return !0;
    if (t instanceof Error && t.cause) t = t.cause;else break;
  }
  return !1;
}
function j5e(e, t, n) {
  if (!n) return e;
  n.throwIfAborted();
  let i = n,
    r,
    s;
  const o = new Promise((l, u) => {
      r = l, s = u;
    }),
    a = () => {
      const l = {
        signal: i,
        resolve: r,
        reject: s
      };
      return i?.removeEventListener("abort", c), i = void 0, r = void 0, s = void 0, l;
    },
    c = () => {
      const {
          signal: l,
          reject: u
        } = a(),
        h = new Error(t);
      h.cause = l?.reason, u?.(h);
    };
  return n.addEventListener("abort", c), e.then(l => a().resolve?.(l), l => a().reject?.(l)), o;
}
function J9c() {
  const e = Date.now();
  return e < $es ? !1 : ($es = e + t6c, !0);
}
function u4g(e) {
  e && (Wbi = !0);
}
function d4g() {
  return Wbi;
}
var e6c,
  Vmt,
  Dvn,
  Ml,
  Hbi,
  $T,
  ld,
  Ues,
  t6c,
  $es,
  Wbi,
  ii = W({
    "errors.js"() {
      "use strict";

      I(), e6c = class {
        constructor() {
          this.listeners = [], this.unexpectedErrorHandler = function (e) {
            setTimeout(() => {
              throw e.stack ? $T.isErrorNoTelemetry(e) ? new $T(e.message + `

` + e.stack) : new Error(e.message + `

` + e.stack) : e;
            }, 0);
          };
        }
        addListener(e) {
          return this.listeners.push(e), () => {
            this._removeListener(e);
          };
        }
        emit(e) {
          this.listeners.forEach(t => {
            t(e);
          });
        }
        _removeListener(e) {
          this.listeners.splice(this.listeners.indexOf(e), 1);
        }
        setUnexpectedErrorHandler(e) {
          this.unexpectedErrorHandler = e;
        }
        getUnexpectedErrorHandler() {
          return this.unexpectedErrorHandler;
        }
        onUnexpectedError(e) {
          this.unexpectedErrorHandler(e), this.emit(e);
        }
        onUnexpectedExternalError(e) {
          this.unexpectedErrorHandler(e);
        }
      }, Vmt = new e6c(), Dvn = "Canceled", Ml = class extends Error {
        constructor() {
          if (super(Dvn), this.name = this.message, Wbi && typeof console < "u" && J9c()) {
            const e = new Error().stack ?? "";
            Ues.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
          }
        }
      }, Hbi = class extends Error {
        constructor(e) {
          super("NotSupported"), e && (this.message = e);
        }
      }, $T = class k4a extends Error {
        constructor(t) {
          super(t), this.name = "CodeExpectedError";
        }
        static fromError(t) {
          if (t instanceof k4a) return t;
          const n = new k4a();
          return n.message = t.message, n.stack = t.stack, n;
        }
        static isErrorNoTelemetry(t) {
          return t.name === "CodeExpectedError";
        }
      }, ld = class Jzm extends Error {
        constructor(t) {
          super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, Jzm.prototype);
        }
      }, Ues = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"], t6c = 5e3, $es = 0, Wbi = !1;
    }
  });
function f6(e, t) {
  const n = this;
  let i = !1,
    r;
  return function () {
    if (i) return r;
    if (i = !0, t) try {
      r = e.apply(n, arguments);
    } finally {
      t();
    } else r = e.apply(n, arguments);
    return r;
  };
}
var r$ = W({
  "functional.js"() {
    "use strict";

    I();
  }
});
function Ure(e, t, n = e.length - 1) {
  const i = pFt(e, t, n);
  if (i !== -1) return e[i];
}
function pFt(e, t, n = e.length - 1) {
  for (let i = n; i >= 0; i--) {
    const r = e[i];
    if (t(r)) return i;
  }
  return -1;
}
function mFt(e, t) {
  const n = gFt(e, t);
  return n === -1 ? void 0 : e[n];
}
function gFt(e, t, n = 0, i = e.length) {
  let r = n,
    s = i;
  for (; r < s;) {
    const o = Math.floor((r + s) / 2);
    t(e[o]) ? r = o + 1 : s = o;
  }
  return r - 1;
}
function h4g(e, t) {
  const n = Lfe(e, t);
  return n === e.length ? void 0 : e[n];
}
function Lfe(e, t, n = 0, i = e.length) {
  let r = n,
    s = i;
  for (; r < s;) {
    const o = Math.floor((r + s) / 2);
    t(e[o]) ? s = o : r = o + 1;
  }
  return r;
}
function Hes(e, t) {
  if (e.length === 0) return;
  let n = e[0];
  for (let i = 1; i < e.length; i++) {
    const r = e[i];
    t(r, n) > 0 && (n = r);
  }
  return n;
}
function n6c(e, t) {
  if (e.length === 0) return;
  let n = e[0];
  for (let i = 1; i < e.length; i++) {
    const r = e[i];
    t(r, n) >= 0 && (n = r);
  }
  return n;
}
function i6c(e, t) {
  return Hes(e, (n, i) => -t(n, i));
}
function p4g(e, t) {
  if (e.length === 0) return -1;
  let n = 0;
  for (let i = 1; i < e.length; i++) {
    const r = e[i];
    t(r, e[n]) > 0 && (n = i);
  }
  return n;
}
function Gbi(e, t) {
  for (const n of e) {
    const i = t(n);
    if (i !== void 0) return i;
  }
}
var Wes,
  Ges,
  HT = W({
    "arraysFind.js"() {
      "use strict";

      I(), Wes = class eKm {
        constructor(t) {
          this._array = t, this._findLastMonotonousLastIdx = 0;
        }
        findLastMonotonous(t) {
          if (eKm.assertInvariants) {
            if (this._prevFindLastPredicate) {
              for (const i of this._array) if (this._prevFindLastPredicate(i) && !t(i)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
            }
            this._prevFindLastPredicate = t;
          }
          const n = gFt(this._array, t, this._findLastMonotonousLastIdx);
          return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
        }
      }, Wes.assertInvariants = !1, Ges = Wes;
    }
  });
function D3(e) {
  if (e.length === 0) throw new Error("Invalid tail call");
  return [e.slice(0, e.length - 1), e[e.length - 1]];
}
function nh(e, t, n = (i, r) => i === r) {
  if (e === t) return !0;
  if (!e || !t || e.length !== t.length) return !1;
  for (let i = 0, r = e.length; i < r; i++) if (!n(e[i], t[i])) return !1;
  return !0;
}
function jbi(e, t) {
  const n = e.length - 1;
  t < n && (e[t] = e[n]), e.pop();
}
function V5e(e, t, n) {
  return Pvn(e.length, i => n(e[i], t));
}
function Pvn(e, t) {
  let n = 0,
    i = e - 1;
  for (; n <= i;) {
    const r = (n + i) / 2 | 0,
      s = t(r);
    if (s < 0) n = r + 1;else if (s > 0) i = r - 1;else return r;
  }
  return -(n + 1);
}
function Vbi(e, t, n) {
  if (e = e | 0, e >= t.length) throw new TypeError("invalid index");
  const i = t[Math.floor(t.length * Math.random())],
    r = [],
    s = [],
    o = [];
  for (const a of t) {
    const c = n(a, i);
    c < 0 ? r.push(a) : c > 0 ? s.push(a) : o.push(a);
  }
  return e < r.length ? Vbi(e, r, n) : e < r.length + o.length ? o[0] : Vbi(e - (r.length + o.length), s, n);
}
function $re(e, t) {
  const n = [];
  let i;
  for (const r of e.slice(0).sort(t)) !i || t(i[0], r) !== 0 ? (i = [r], n.push(i)) : i.push(r);
  return n;
}
function* qbi(e, t) {
  let n, i;
  for (const r of e) i !== void 0 && t(i, r) ? n.push(r) : (n && (yield n), n = [r]), i = r;
  n && (yield n);
}
function r6c(e, t) {
  for (let n = 0; n <= e.length; n++) t(n === 0 ? void 0 : e[n - 1], n === e.length ? void 0 : e[n]);
}
function m4g(e, t) {
  for (let n = 0; n < e.length; n++) t(n === 0 ? void 0 : e[n - 1], e[n], n + 1 === e.length ? void 0 : e[n + 1]);
}
function jes(e, t, n) {
  const i = [];
  function r(a, c, l) {
    if (c === 0 && l.length === 0) return;
    const u = i[i.length - 1];
    u && u.start + u.deleteCount === a ? (u.deleteCount += c, u.toInsert.push(...l)) : i.push({
      start: a,
      deleteCount: c,
      toInsert: l
    });
  }
  let s = 0,
    o = 0;
  for (;;) {
    if (s === e.length) {
      r(s, 0, t.slice(o));
      break;
    }
    if (o === t.length) {
      r(s, e.length - s, []);
      break;
    }
    const a = e[s],
      c = t[o],
      l = n(a, c);
    l === 0 ? (s += 1, o += 1) : l < 0 ? (r(s, 1, []), s += 1) : l > 0 && (r(s, 0, [c]), o += 1);
  }
  return i;
}
function NKe(e, t, n) {
  const i = jes(e, t, n),
    r = [],
    s = [];
  for (const o of i) r.push(...e.slice(o.start, o.start + o.deleteCount)), s.push(...o.toInsert);
  return {
    removed: r,
    added: s
  };
}
function g4g(e, t, n) {
  if (n === 0) return [];
  const i = e.slice(0, n).sort(t);
  return f4g(e, t, i, n, e.length), i;
}
function f4g(e, t, n, i, r) {
  for (const s = n.length; i < r; i++) {
    const o = e[i];
    if (t(o, n[s - 1]) < 0) {
      n.pop();
      const a = Lfe(n, c => t(o, c) < 0);
      n.splice(a, 0, o);
    }
  }
}
function id(e) {
  return e.filter(t => !!t);
}
function Lvn(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) e[n] && (e[t] = e[n], t += 1);
  e.length = t;
}
function v4g(e, t, n) {
  e.splice(n, 0, e.splice(t, 1)[0]);
}
function zbi(e) {
  return !Array.isArray(e) || e.length === 0;
}
function iy(e) {
  return Array.isArray(e) && e.length > 0;
}
function eg(e, t = n => n) {
  const n = new Set();
  return e.filter(i => {
    const r = t(i);
    return n.has(r) ? !1 : (n.add(r), !0);
  });
}
function _4g(e) {
  const t = new Set();
  return n => {
    const i = e(n);
    return t.has(i) ? !1 : (t.add(i), !0);
  };
}
function b4g(e, t, n = (i, r) => i === r) {
  let i = 0;
  for (let r = 0, s = Math.min(e.length, t.length); r < s && n(e[r], t[r]); r++) i++;
  return i;
}
function s$(e, t) {
  let n = typeof t == "number" ? e : 0;
  typeof t == "number" ? n = e : (n = 0, t = e);
  const i = [];
  if (n <= t) for (let r = n; r < t; r++) i.push(r);else for (let r = n; r > t; r--) i.push(r);
  return i;
}
function Nvn(e, t, n) {
  return e.reduce((i, r) => (i[t(r)] = n ? n(r) : r, i), Object.create(null));
}
function OKe(e, t) {
  return e.push(t), () => Ves(e, t);
}
function Ves(e, t) {
  const n = e.indexOf(t);
  if (n > -1) return e.splice(n, 1), t;
}
function Ovn(e, t, n) {
  const i = e.slice(0, t),
    r = e.slice(t);
  return i.concat(n, r);
}
function Fvn(e, t) {
  let n;
  if (typeof t == "number") {
    let i = t;
    n = () => {
      const r = Math.sin(i++) * 179426549;
      return r - Math.floor(r);
    };
  } else n = Math.random;
  for (let i = e.length - 1; i > 0; i -= 1) {
    const r = Math.floor(n() * (i + 1)),
      s = e[i];
    e[i] = e[r], e[r] = s;
  }
}
function qes(e, t) {
  const n = e.indexOf(t);
  n > -1 && (e.splice(n, 1), e.unshift(t));
}
function Kbi(e, t) {
  const n = e.indexOf(t);
  n > -1 && (e.splice(n, 1), e.push(t));
}
function zes(e, t) {
  for (const n of t) e.push(n);
}
function y4g(e, t) {
  return Array.isArray(e) ? e.map(t) : t(e);
}
function fV(e) {
  return Array.isArray(e) ? e : [e];
}
function Ybi(e, t, n) {
  const i = s6c(e, t),
    r = e.length,
    s = n.length;
  e.length = r + s;
  for (let o = r - 1; o >= i; o--) e[o + s] = e[o];
  for (let o = 0; o < s; o++) e[o + i] = n[o];
}
function Xbi(e, t, n, i) {
  const r = s6c(e, t);
  let s = e.splice(r, n);
  return s === void 0 && (s = []), Ybi(e, r, i), s;
}
function s6c(e, t) {
  return t < 0 ? Math.max(t + e.length, 0) : Math.min(t, e.length);
}
function OP(e, t) {
  return (n, i) => t(e(n), e(i));
}
function o6c(...e) {
  return (t, n) => {
    for (const i of e) {
      const r = i(t, n);
      if (!tee.isNeitherLessOrGreaterThan(r)) return r;
    }
    return tee.neitherLessOrGreaterThan;
  };
}
function a6c(e) {
  return (t, n) => -e(t, n);
}
function S4g(e) {
  return (t, n) => t === void 0 ? n === void 0 ? tee.neitherLessOrGreaterThan : tee.lessThan : n === void 0 ? tee.greaterThan : e(t, n);
}
async function k4g(e, t) {
  return (await Promise.all(e.map(async (i, r) => ({
    element: i,
    ok: await t(i, r)
  })))).find(i => i.ok)?.element;
}
var tee,
  b5,
  c6c,
  Nfe,
  Zbi,
  fFt,
  l6c,
  br = W({
    "arrays.js"() {
      "use strict";

      I(), HT(), ii(), (e => {
        function t(s) {
          return s < 0;
        }
        e.isLessThan = t;
        function n(s) {
          return s <= 0;
        }
        e.isLessThanOrEqual = n;
        function i(s) {
          return s > 0;
        }
        e.isGreaterThan = i;
        function r(s) {
          return s === 0;
        }
        e.isNeitherLessOrGreaterThan = r, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
      })(tee || (tee = {})), b5 = (e, t) => e - t, c6c = (e, t) => b5(e ? 1 : 0, t ? 1 : 0), Nfe = class {
        constructor(e) {
          this.items = e, this.firstIdx = 0, this.lastIdx = this.items.length - 1;
        }
        get length() {
          return this.lastIdx - this.firstIdx + 1;
        }
        takeWhile(e) {
          let t = this.firstIdx;
          for (; t < this.items.length && e(this.items[t]);) t++;
          const n = t === this.firstIdx ? null : this.items.slice(this.firstIdx, t);
          return this.firstIdx = t, n;
        }
        takeFromEndWhile(e) {
          let t = this.lastIdx;
          for (; t >= 0 && e(this.items[t]);) t--;
          const n = t === this.lastIdx ? null : this.items.slice(t + 1, this.lastIdx + 1);
          return this.lastIdx = t, n;
        }
        peek() {
          if (this.length !== 0) return this.items[this.firstIdx];
        }
        peekLast() {
          if (this.length !== 0) return this.items[this.lastIdx];
        }
        dequeue() {
          const e = this.items[this.firstIdx];
          return this.firstIdx++, e;
        }
        removeLast() {
          const e = this.items[this.lastIdx];
          return this.lastIdx--, e;
        }
        takeCount(e) {
          const t = this.items.slice(this.firstIdx, this.firstIdx + e);
          return this.firstIdx += e, t;
        }
      }, Zbi = class w4a {
        constructor(t) {
          this.iterate = t;
        }
        forEach(t) {
          this.iterate(n => (t(n), !0));
        }
        toArray() {
          const t = [];
          return this.iterate(n => (t.push(n), !0)), t;
        }
        filter(t) {
          return new w4a(n => this.iterate(i => t(i) ? n(i) : !0));
        }
        map(t) {
          return new w4a(n => this.iterate(i => n(t(i))));
        }
        some(t) {
          let n = !1;
          return this.iterate(i => (n = t(i), !n)), n;
        }
        findFirst(t) {
          let n;
          return this.iterate(i => t(i) ? (n = i, !1) : !0), n;
        }
        findLast(t) {
          let n;
          return this.iterate(i => (t(i) && (n = i), !0)), n;
        }
        findLastMaxBy(t) {
          let n,
            i = !0;
          return this.iterate(r => ((i || tee.isGreaterThan(t(r, n))) && (i = !1, n = r), !0)), n;
        }
      }, Zbi.empty = new Zbi(e => {}), fFt = Zbi, l6c = class C4a {
        constructor(t) {
          this._indexMap = t;
        }
        static createSortPermutation(t, n) {
          const i = Array.from(t.keys()).sort((r, s) => n(t[r], t[s]));
          return new C4a(i);
        }
        apply(t) {
          return t.map((n, i) => t[this._indexMap[i]]);
        }
        inverse() {
          const t = this._indexMap.slice();
          for (let n = 0; n < this._indexMap.length; n++) t[this._indexMap[n]] = n;
          return new C4a(t);
        }
      };
    }
  });
function qmt(e, t, n) {
  let i = e.get(t);
  return i === void 0 && (i = n, e.set(t, i)), i;
}
function w4g(e) {
  return Array.isArray(e);
}
function u6c(e, t) {
  if (e === t) return !0;
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) if (!t.has(n) || t.get(n) !== i) return !1;
  for (const [n] of t) if (!e.has(n)) return !1;
  return !0;
}