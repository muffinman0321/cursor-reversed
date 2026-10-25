function hYy(t, e, n, i, r, s) {
  if (dYy(e) || ["mark", "measure"].includes(e.entryType) && kte(e.name, s)) return;
  const o = ppn(!1),
    a = Ej(o ? o.requestStart : 0),
    l = r + Math.max(n, a),
    c = r + n,
    u = c + i,
    d = {
      [YE]: "auto.resource.browser.metrics"
    };
  l !== c && (d["sentry.browser.measure_happened_before_request"] = !0, d["sentry.browser.measure_start_time"] = l), pYy(d, e), l <= u && G_t(t, l, u, {
    name: e.name,
    op: e.entryType,
    attributes: d
  });
}
function pYy(t, e) {
  try {
    const n = e.detail;
    if (!n) return;
    if (typeof n == "object") {
      for (const [i, r] of Object.entries(n)) if (r && mke(r)) t[`sentry.browser.measure.detail.${i}`] = r;else if (r !== void 0) try {
        t[`sentry.browser.measure.detail.${i}`] = JSON.stringify(r);
      } catch {}
      return;
    }
    if (mke(n)) {
      t["sentry.browser.measure.detail"] = n;
      return;
    }
    try {
      t["sentry.browser.measure.detail"] = JSON.stringify(n);
    } catch {}
  } catch {}
}
function mYy(t, e, n) {
  ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach(i => {
    Sbr(t, e, i, n);
  }), Sbr(t, e, "secureConnection", n, "TLS/SSL"), Sbr(t, e, "fetch", n, "cache"), Sbr(t, e, "domainLookup", n, "DNS"), gYy(t, e, n);
}
function Sbr(t, e, n, i, r = n) {
  const s = fYy(n),
    o = e[s],
    a = e[`${n}Start`];
  !a || !o || G_t(t, i + Ej(a), i + Ej(o), {
    op: `browser.${r}`,
    name: e.name,
    attributes: {
      [YE]: "auto.ui.browser.metrics",
      ...(n === "redirect" && e.redirectCount != null ? {
        "http.redirect_count": e.redirectCount
      } : {})
    }
  });
}
function fYy(t) {
  return t === "secureConnection" ? "connectEnd" : t === "fetch" ? "domainLookupStart" : `${t}End`;
}
function gYy(t, e, n) {
  const i = n + Ej(e.requestStart),
    r = n + Ej(e.responseEnd),
    s = n + Ej(e.responseStart);
  e.responseEnd && (G_t(t, i, r, {
    op: "browser.request",
    name: e.name,
    attributes: {
      [YE]: "auto.ui.browser.metrics"
    }
  }), G_t(t, s, r, {
    op: "browser.response",
    name: e.name,
    attributes: {
      [YE]: "auto.ui.browser.metrics"
    }
  }));
}
function vYy(t, e, n, i, r, s, o) {
  if (e.initiatorType === "xmlhttprequest" || e.initiatorType === "fetch") return;
  const a = e.initiatorType ? `resource.${e.initiatorType}` : "resource.other";
  if (o?.includes(a)) return;
  const l = {
      [YE]: "auto.resource.browser.metrics"
    },
    c = Jge(n);
  c.protocol && (l["url.scheme"] = c.protocol.split(":").pop()), c.host && (l["server.address"] = c.host), l["url.same_origin"] = n.includes(Kk.location.origin), yYy(e, l, [["responseStatus", "http.response.status_code"], ["transferSize", "http.response_transfer_size"], ["encodedBodySize", "http.response_content_length"], ["decodedBodySize", "http.decoded_response_content_length"], ["renderBlockingStatus", "resource.render_blocking_status"], ["deliveryType", "http.response_delivery_type"]]);
  const u = {
      ...l,
      ...yPo(e)
    },
    d = s + i,
    h = d + r;
  G_t(t, d, h, {
    name: n.replace(Kk.location.origin, ""),
    op: a,
    attributes: u
  });
}
function _Yy(t) {
  const e = Kk.navigator;
  if (!e) return;
  const n = e.connection;
  n && (n.effectiveType && t.setAttribute("effectiveConnectionType", n.effectiveType), n.type && t.setAttribute("connectionType", n.type), _Po(n.rtt) && (iAe["connection.rtt"] = {
    value: n.rtt,
    unit: "millisecond"
  })), _Po(e.deviceMemory) && t.setAttribute("deviceMemory", `${e.deviceMemory} GB`), _Po(e.hardwareConcurrency) && t.setAttribute("hardwareConcurrency", String(e.hardwareConcurrency));
}
function bYy(t, e) {
  ive && e.recordLcpOnPageloadSpan && (ive.element && t.setAttribute("lcp.element", Rse(ive.element)), ive.id && t.setAttribute("lcp.id", ive.id), ive.url && t.setAttribute("lcp.url", ive.url.trim().slice(0, 200)), ive.loadTime != null && t.setAttribute("lcp.loadTime", ive.loadTime), ive.renderTime != null && t.setAttribute("lcp.renderTime", ive.renderTime), t.setAttribute("lcp.size", ive.size)), kbr?.sources && e.recordClsOnPageloadSpan && kbr.sources.forEach((n, i) => t.setAttribute(`cls.source.${i + 1}`, Rse(n.node)));
}
function yYy(t, e, n) {
  n.forEach(([i, r]) => {
    const s = t[i];
    s != null && (typeof s == "number" && s < Dhd || typeof s == "string") && (e[r] = s);
  });
}
function SYy(t) {
  const e = ppn(!1);
  if (!e) return;
  const {
    responseStart: n,
    requestStart: i
  } = e;
  i <= n && (t["ttfb.requestTime"] = {
    value: n - i,
    unit: "millisecond"
  });
}
var Dhd,
  SPo,
  iAe,
  ive,
  kbr,
  kYy = L({
    "browserMetrics.js"() {
      "use strict";

      E(), vh(), Pse(), tYy(), bpn(), rYy(), whd(), B4t(), mpn(), ubr(), cPo(), aYy(), Dhd = 2147483647, SPo = 0, iAe = {};
    }
  });
function Nhd() {
  return tei() && az() ? W_t("element", Lhd) : () => {};
}
var Lhd,
  wYy = L({
    "elementTiming.js"() {
      "use strict";

      E(), vh(), bpn(), B4t(), Lhd = ({
        entries: t
      }) => {
        const e = HN(),
          n = e ? $N(e) : void 0,
          i = n ? zb(n).description : qb().getScopeData().transactionName;
        t.forEach(r => {
          const s = r;
          if (!s.identifier) return;
          const o = s.name,
            a = s.renderTime,
            l = s.loadTime,
            [c, u] = l ? [Ej(l), "load-time"] : a ? [Ej(a), "render-time"] : [R3(), "entry-emission"],
            d = o === "image-paint" ? Ej(Math.max(0, (a ?? 0) - (l ?? 0))) : 0,
            h = {
              [YE]: "auto.ui.browser.elementtiming",
              [Ax]: "ui.elementtiming",
              [tF]: "component",
              "sentry.span_start_time_source": u,
              "sentry.transaction_name": i,
              "element.id": s.id,
              "element.type": s.element?.tagName?.toLowerCase() || "unknown",
              "element.size": s.naturalWidth && s.naturalHeight ? `${s.naturalWidth}x${s.naturalHeight}` : void 0,
              "element.render_time": a,
              "element.load_time": l,
              "element.url": s.url || void 0,
              "element.identifier": s.identifier,
              "element.paint_type": o
            };
          Uet({
            name: `element[${s.identifier}]`,
            attributes: h,
            startTime: c,
            onlyIfParent: !0
          }, p => {
            p.end(c + d);
          });
        });
      };
    }
  });
function kPo(t) {
  Oet("dom", t), Fet("dom", CYy);
}
function CYy() {
  if (!Kk.document) return;
  const t = pke.bind(null, "dom"),
    e = Ohd(t, !0);
  Kk.document.addEventListener("click", e, !1), Kk.document.addEventListener("keypress", e, !1), ["EventTarget", "Node"].forEach(n => {
    const r = Kk[n]?.prototype;
    r?.hasOwnProperty?.("addEventListener") && (cD(r, "addEventListener", function (s) {
      return function (o, a, l) {
        if (o === "click" || o == "keypress") try {
          const c = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {},
            u = c[o] = c[o] || {
              refCount: 0
            };
          if (!u.handler) {
            const d = Ohd(t);
            u.handler = d, s.call(this, o, d, l);
          }
          u.refCount++;
        } catch {}
        return s.call(this, o, a, l);
      };
    }), cD(r, "removeEventListener", function (s) {
      return function (o, a, l) {
        if (o === "click" || o == "keypress") try {
          const c = this.__sentry_instrumentation_handlers__ || {},
            u = c[o];
          u && (u.refCount--, u.refCount <= 0 && (s.call(this, o, u.handler, l), u.handler = void 0, delete c[o]), Object.keys(c).length === 0 && delete this.__sentry_instrumentation_handlers__);
        } catch {}
        return s.call(this, o, a, l);
      };
    }));
  });
}
function TYy(t) {
  if (t.type !== wPo) return !1;
  try {
    if (!t.target || t.target._sentryId !== CPo) return !1;
  } catch {}
  return !0;
}
function EYy(t, e) {
  return t !== "keypress" ? !1 : e?.tagName ? !(e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable) : !0;
}
function Ohd(t, e = !1) {
  return n => {
    if (!n || n._sentryCaptured) return;
    const i = IYy(n);
    if (EYy(n.type, i)) return;
    tZ(n, "_sentryCaptured", !0), i && !i._sentryId && tZ(i, "_sentryId", rM());
    const r = n.type === "keypress" ? "input" : n.type;
    TYy(n) || (t({
      event: n,
      name: r,
      global: e
    }), wPo = n.type, CPo = i ? i._sentryId : void 0), clearTimeout(Bhd), Bhd = Kk.setTimeout(() => {
      CPo = void 0, wPo = void 0;
    }, Fhd);
  };
}
function IYy(t) {
  try {
    return t.target;
  } catch {
    return null;
  }
}
var Fhd,
  Bhd,
  wPo,
  CPo,
  xYy = L({
    "dom.js"() {
      "use strict";

      E(), vh(), Pse(), Fhd = 1e3;
    }
  });
function j4t(t) {
  const e = "history";
  Oet(e, t), Fet(e, AYy);
}
function AYy() {
  if (Kk.addEventListener("popstate", () => {
    const e = Kk.location.href,
      n = wbr;
    if (wbr = e, n === e) return;
    pke("history", {
      from: n,
      to: e
    });
  }), !Idd()) return;
  function t(e) {
    return function (...n) {
      const i = n.length > 2 ? n[2] : void 0;
      if (i) {
        const r = wbr,
          s = RYy(String(i));
        if (wbr = s, r === s) return e.apply(this, n);
        pke("history", {
          from: r,
          to: s
        });
      }
      return e.apply(this, n);
    };
  }
  cD(Kk.history, "pushState", t), cD(Kk.history, "replaceState", t);
}
function RYy(t) {
  try {
    return new URL(t, Kk.location.origin).toString();
  } catch {
    return t;
  }
}
var wbr,
  PYy = L({
    "history.js"() {
      "use strict";

      E(), vh(), Pse();
    }
  });
function iei(t) {
  const e = sei[t];
  if (e) return e;
  let n = Kk[t];
  if (abr(n)) return sei[t] = n.bind(Kk);
  const i = Kk.document;
  if (i && typeof i.createElement == "function") try {
    const r = i.createElement("iframe");
    r.hidden = !0, i.head.appendChild(r);
    const s = r.contentWindow;
    s?.[t] && (n = s[t]), i.head.removeChild(r);
  } catch (r) {
    H_t && so.warn(`Could not create sandbox iframe for ${t} check, bailing to window.${t}: `, r);
  }
  return n && (sei[t] = n.bind(Kk));
}
function Uhd(t) {
  sei[t] = void 0;
}
function rei(...t) {
  return iei("setTimeout")(...t);
}
var sei,
  MYy = L({
    "getNativeImplementation.js"() {
      "use strict";

      E(), vh(), VJn(), Pse(), sei = {};
    }
  });
function ypn(t) {
  Oet("xhr", t), Fet("xhr", DYy);
}
function DYy() {
  if (!Kk.XMLHttpRequest) return;
  const t = XMLHttpRequest.prototype;
  t.open = new Proxy(t.open, {
    apply(e, n, i) {
      const r = new Error(),
        s = R3() * 1e3,
        o = Cde(i[0]) ? i[0].toUpperCase() : void 0,
        a = NYy(i[1]);
      if (!o || !a) return e.apply(n, i);
      n[rve] = {
        method: o,
        url: a,
        request_headers: {}
      }, o === "POST" && a.match(/sentry_key/) && (n.__sentry_own_request__ = !0);
      const l = () => {
        const c = n[rve];
        if (c && n.readyState === 4) {
          try {
            c.status_code = n.status;
          } catch {}
          const u = {
            endTimestamp: R3() * 1e3,
            startTimestamp: s,
            xhr: n,
            virtualError: r
          };
          pke("xhr", u);
        }
      };
      return "onreadystatechange" in n && typeof n.onreadystatechange == "function" ? n.onreadystatechange = new Proxy(n.onreadystatechange, {
        apply(c, u, d) {
          return l(), c.apply(u, d);
        }
      }) : n.addEventListener("readystatechange", l), n.setRequestHeader = new Proxy(n.setRequestHeader, {
        apply(c, u, d) {
          const [h, p] = d,
            f = u[rve];
          return f && Cde(h) && Cde(p) && (f.request_headers[h.toLowerCase()] = p), c.apply(u, d);
        }
      }), e.apply(n, i);
    }
  }), t.send = new Proxy(t.send, {
    apply(e, n, i) {
      const r = n[rve];
      if (!r) return e.apply(n, i);
      i[0] !== void 0 && (r.body = i[0]);
      const s = {
        startTimestamp: R3() * 1e3,
        xhr: n
      };
      return pke("xhr", s), e.apply(n, i);
    }
  });
}
function NYy(t) {
  if (Cde(t)) return t;
  try {
    return t.toString();
  } catch {}
}
var rve,
  LYy = L({
    "xhr.js"() {
      "use strict";

      E(), vh(), Pse(), rve = "__sentry_xhr_v3__";
    }
  });
function jhd(t) {
  return new URLSearchParams(t).toString();
}
function Spn(t, e = so) {
  try {
    if (typeof t == "string") return [t];
    if (t instanceof URLSearchParams) return [t.toString()];
    if (t instanceof FormData) return [jhd(t)];
    if (!t) return [void 0];
  } catch (n) {
    return H_t && e.error(n, "Failed to serialize body", t), [void 0, "BODY_PARSE_ERROR"];
  }
  return H_t && e.log("Skipping network body because of body type", t), [void 0, "UNPARSEABLE_BODY_TYPE"];
}
function Cbr(t = []) {
  if (!(t.length !== 2 || typeof t[1] != "object")) return t[1].body;
}
function TPo(t) {
  let e;
  try {
    e = t.getAllResponseHeaders();
  } catch (n) {
    return H_t && so.error(n, "Failed to get xhr response headers", t), {};
  }
  return e ? e.split(`\r
`).reduce((n, i) => {
    const [r, s] = i.split(": ");
    return s && (n[r.toLowerCase()] = s), n;
  }, {}) : {};
}
var OYy = L({
    "networkUtils.js"() {
      "use strict";

      E(), vh(), VJn();
    }
  }),
  oZ = L({
    "index.js"() {
      "use strict";

      E(), bpn(), kYy(), wYy(), B4t(), xYy(), PYy(), MYy(), LYy(), OYy(), whd();
    }
  });
function $hd(t, e) {
  const n = t;
  typeof n.vscodeWindowId != "number" && Object.defineProperty(n, "vscodeWindowId", {
    get: () => e
  });
}
function Mse(t) {
  return t === Ut ? !1 : typeof t?.vscodeWindowId == "number";
}
function Dse(t, e = 0) {
  const n = t.vscodeWindowId;
  return typeof n == "number" ? n : e;
}
var Ut,
  Ns = L({
    "window.js"() {
      "use strict";

      E(), Ut = window;
    }
  });
function Hhd(t, e) {
  const n = Object.create(null);
  for (const i of t) {
    const r = e(i);
    let s = n[r];
    s || (s = n[r] = []), s.push(i);
  }
  return n;
}
function Whd(t, e) {
  const n = [],
    i = [];
  for (const r of t) e.has(r) || n.push(r);
  for (const r of e) t.has(r) || i.push(r);
  return {
    removed: n,
    added: i
  };
}
function FYy(t, e) {
  const n = [],
    i = [];
  for (const [r, s] of t) e.has(r) || n.push(s);
  for (const [r, s] of e) t.has(r) || i.push(s);
  return {
    removed: n,
    added: i
  };
}
function BYy(t, e) {
  const n = new Set();
  for (const i of e) t.has(i) && n.add(i);
  return n;
}
var Ghd,
  qhd,
  zhd,
  $4t = L({
    "collections.js"() {
      "use strict";

      E(), zhd = class {
        constructor(t, e) {
          this.toKey = e, this._map = new Map(), this[Ghd] = "SetWithKey";
          for (const n of t) this.add(n);
        }
        get size() {
          return this._map.size;
        }
        add(t) {
          const e = this.toKey(t);
          return this._map.set(e, t), this;
        }
        delete(t) {
          return this._map.delete(this.toKey(t));
        }
        has(t) {
          return this._map.has(this.toKey(t));
        }
        *entries() {
          for (const t of this._map.values()) yield [t, t];
        }
        keys() {
          return this.values();
        }
        *values() {
          for (const t of this._map.values()) yield t;
        }
        clear() {
          this._map.clear();
        }
        forEach(t, e) {
          this._map.forEach(n => t.call(e, n, n, this));
        }
        [(qhd = Symbol.iterator, Ghd = Symbol.toStringTag, qhd)]() {
          return this.values();
        }
      };
    }
  });
function UYy(t) {
  H4t.setUnexpectedErrorHandler(t);
}
function oei(t) {
  H4t.onUnexpectedError(t);
}
function Sr(t) {
  Ra(t) || H4t.onUnexpectedError(t);
}
function aP(t) {
  Ra(t) || H4t.onUnexpectedExternalError(t);
}
function Tbr(t) {
  if (t instanceof Error) {
    const {
        name: e,
        message: n,
        cause: i
      } = t,
      r = t.stacktrace || t.stack;
    return {
      $isError: !0,
      name: e,
      message: n,
      stack: r,
      noTelemetry: uD.isErrorNoTelemetry(t),
      cause: i ? Tbr(i) : void 0,
      code: t.code
    };
  }
  return t;
}
function kpn(t) {
  let e;
  return t.noTelemetry ? e = new uD() : (e = new Error(), e.name = t.name), e.message = t.message, e.stack = t.stack, t.code && (e.code = t.code), t.cause && (e.cause = kpn(t.cause)), e;
}
function Ra(t) {
  return t instanceof Mc ? !0 : t instanceof Error && t.name === aei && t.message === aei;
}
function DOe() {
  const t = new Error(aei);
  return t.name = t.message, t;
}
function xde(t) {
  return new DOMException(t, "AbortError");
}
function _S(t) {
  return t ? new Error(`Illegal argument: ${t}`) : new Error("Illegal argument");
}
function EPo(t) {
  return t ? new Error(`Illegal state: ${t}`) : new Error("Illegal state");
}
function sg(t) {
  return t ? t.message ? t.message : t.stack ? t.stack.split(`
`)[0] : String(t) : "Error";
}
function IPo(t) {
  let e = t;
  for (; e;) {
    if (e instanceof DOMException && e.name === "TimeoutError") return !0;
    if (e instanceof Error && e.cause) e = e.cause;else break;
  }
  return !1;
}
function n$e(t, e, n) {
  if (!n) return t;
  n.throwIfAborted();
  let i = n,
    r,
    s;
  const o = new Promise((c, u) => {
      r = c, s = u;
    }),
    a = () => {
      const c = {
        signal: i,
        resolve: r,
        reject: s
      };
      return i?.removeEventListener("abort", l), i = void 0, r = void 0, s = void 0, c;
    },
    l = () => {
      const {
          signal: c,
          reject: u
        } = a(),
        d = new Error(e);
      d.cause = c?.reason, u?.(d);
    };
  return n.addEventListener("abort", l), t.then(c => a().resolve?.(c), c => a().reject?.(c)), o;
}
function Vhd() {
  const t = Date.now();
  return t < APo ? !1 : (APo = t + Yhd, !0);
}
function jYy(t) {
  t && (Ibr = !0);
}
function $Yy() {
  return Ibr;
}
var Khd,
  H4t,
  aei,
  Mc,
  Ebr,
  uD,
  Ph,
  xPo,
  Yhd,
  APo,
  Ibr,
  bi = L({
    "errors.js"() {
      "use strict";

      E(), Khd = class {
        constructor() {
          this.listeners = [], this.unexpectedErrorHandler = function (t) {
            setTimeout(() => {
              throw t.stack ? uD.isErrorNoTelemetry(t) ? new uD(t.message + `

` + t.stack) : new Error(t.message + `

` + t.stack) : t;
            }, 0);
          };
        }
        addListener(t) {
          return this.listeners.push(t), () => {
            this._removeListener(t);
          };
        }
        emit(t) {
          this.listeners.forEach(e => {
            e(t);
          });
        }
        _removeListener(t) {
          this.listeners.splice(this.listeners.indexOf(t), 1);
        }
        setUnexpectedErrorHandler(t) {
          this.unexpectedErrorHandler = t;
        }
        getUnexpectedErrorHandler() {
          return this.unexpectedErrorHandler;
        }
        onUnexpectedError(t) {
          this.unexpectedErrorHandler(t), this.emit(t);
        }
        onUnexpectedExternalError(t) {
          this.unexpectedErrorHandler(t);
        }
      }, H4t = new Khd(), aei = "Canceled", Mc = class extends Error {
        constructor() {
          if (super(aei), this.name = this.message, Ibr && typeof console < "u" && Vhd()) {
            const t = new Error().stack ?? "";
            xPo.some(e => t.includes(e)) && console.trace("[DebugCancellation] CancellationError created");
          }
        }
      }, Ebr = class extends Error {
        constructor(t) {
          super("NotSupported"), t && (this.message = t);
        }
      }, uD = class lgu extends Error {
        constructor(e) {
          super(e), this.name = "CodeExpectedError";
        }
        static fromError(e) {
          if (e instanceof lgu) return e;
          const n = new lgu();
          return n.message = e.message, n.stack = e.stack, n;
        }
        static isErrorNoTelemetry(e) {
          return e.name === "CodeExpectedError";
        }
      }, Ph = class mly extends Error {
        constructor(e) {
          super(e || "An unexpected bug occurred."), Object.setPrototypeOf(this, mly.prototype);
        }
      }, xPo = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"], Yhd = 5e3, APo = 0, Ibr = !1;
    }
  });
function aZ(t, e) {
  const n = this;
  let i = !1,
    r;
  return function () {
    if (i) return r;
    if (i = !0, e) try {
      r = t.apply(n, arguments);
    } finally {
      e();
    } else r = t.apply(n, arguments);
    return r;
  };
}
var Nse = L({
  "functional.js"() {
    "use strict";

    E();
  }
});
function rAe(t, e, n = t.length - 1) {
  const i = Xhd(t, e, n);
  if (i !== -1) return t[i];
}
function Xhd(t, e, n = t.length - 1) {
  for (let i = n; i >= 0; i--) {
    const r = t[i];
    if (e(r)) return i;
  }
  return -1;
}
function wpn(t, e) {
  const n = Cpn(t, e);
  return n === -1 ? void 0 : t[n];
}
function Cpn(t, e, n = 0, i = t.length) {
  let r = n,
    s = i;
  for (; r < s;) {
    const o = Math.floor((r + s) / 2);
    e(t[o]) ? r = o + 1 : s = o;
  }
  return r - 1;
}
function HYy(t, e) {
  const n = i$e(t, e);
  return n === t.length ? void 0 : t[n];
}
function i$e(t, e, n = 0, i = t.length) {
  let r = n,
    s = i;
  for (; r < s;) {
    const o = Math.floor((r + s) / 2);
    e(t[o]) ? s = o : r = o + 1;
  }
  return r;
}
function RPo(t, e) {
  if (t.length === 0) return;
  let n = t[0];
  for (let i = 1; i < t.length; i++) {
    const r = t[i];
    e(r, n) > 0 && (n = r);
  }
  return n;
}
function Qhd(t, e) {
  if (t.length === 0) return;
  let n = t[0];
  for (let i = 1; i < t.length; i++) {
    const r = t[i];
    e(r, n) >= 0 && (n = r);
  }
  return n;
}
function Zhd(t, e) {
  return RPo(t, (n, i) => -e(n, i));
}
function WYy(t, e) {
  if (t.length === 0) return -1;
  let n = 0;
  for (let i = 1; i < t.length; i++) {
    const r = t[i];
    e(r, t[n]) > 0 && (n = i);
  }
  return n;
}
function GYy(t, e) {
  for (const n of t) {
    const i = e(n);
    if (i !== void 0) return i;
  }
}
var PPo,
  MPo,
  p4 = L({
    "arraysFind.js"() {
      "use strict";

      E(), PPo = class fly {
        constructor(e) {
          this._array = e, this._findLastMonotonousLastIdx = 0;
        }
        findLastMonotonous(e) {
          if (fly.assertInvariants) {
            if (this._prevFindLastPredicate) {
              for (const i of this._array) if (this._prevFindLastPredicate(i) && !e(i)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
            }
            this._prevFindLastPredicate = e;
          }
          const n = Cpn(this._array, e, this._findLastMonotonousLastIdx);
          return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
        }
      }, PPo.assertInvariants = !1, MPo = PPo;
    }
  });
function g8(t) {
  if (t.length === 0) throw new Error("Invalid tail call");
  return [t.slice(0, t.length - 1), t[t.length - 1]];
}
function dm(t, e, n = (i, r) => i === r) {
  if (t === e) return !0;
  if (!t || !e || t.length !== e.length) return !1;
  for (let i = 0, r = t.length; i < r; i++) if (!n(t[i], e[i])) return !1;
  return !0;
}
function xbr(t, e) {
  const n = t.length - 1;
  e < n && (t[e] = t[n]), t.pop();
}
function q_t(t, e, n) {
  return Jhd(t.length, i => n(t[i], e));
}
function Jhd(t, e) {
  let n = 0,
    i = t - 1;
  for (; n <= i;) {
    const r = (n + i) / 2 | 0,
      s = e(r);
    if (s < 0) n = r + 1;else if (s > 0) i = r - 1;else return r;
  }
  return -(n + 1);
}
function Abr(t, e, n) {
  if (t = t | 0, t >= e.length) throw new TypeError("invalid index");
  const i = e[Math.floor(e.length * Math.random())],
    r = [],
    s = [],
    o = [];
  for (const a of e) {
    const l = n(a, i);
    l < 0 ? r.push(a) : l > 0 ? s.push(a) : o.push(a);
  }
  return t < r.length ? Abr(t, r, n) : t < r.length + o.length ? o[0] : Abr(t - (r.length + o.length), s, n);
}
function lei(t, e) {
  const n = [];
  let i;
  for (const r of t.slice(0).sort(e)) !i || e(i[0], r) !== 0 ? (i = [r], n.push(i)) : i.push(r);
  return n;
}
function* Rbr(t, e) {
  let n, i;
  for (const r of t) i !== void 0 && e(i, r) ? n.push(r) : (n && (yield n), n = [r]), i = r;
  n && (yield n);
}
function epd(t, e) {
  for (let n = 0; n <= t.length; n++) e(n === 0 ? void 0 : t[n - 1], n === t.length ? void 0 : t[n]);
}
function qYy(t, e) {
  for (let n = 0; n < t.length; n++) e(n === 0 ? void 0 : t[n - 1], t[n], n + 1 === t.length ? void 0 : t[n + 1]);
}
function DPo(t, e, n) {
  const i = [];
  function r(a, l, c) {
    if (l === 0 && c.length === 0) return;
    const u = i[i.length - 1];
    u && u.start + u.deleteCount === a ? (u.deleteCount += l, u.toInsert.push(...c)) : i.push({
      start: a,
      deleteCount: l,
      toInsert: c
    });
  }
  let s = 0,
    o = 0;
  for (;;) {
    if (s === t.length) {
      r(s, 0, e.slice(o));
      break;
    }
    if (o === e.length) {
      r(s, t.length - s, []);
      break;
    }
    const a = t[s],
      l = e[o],
      c = n(a, l);
    c === 0 ? (s += 1, o += 1) : c < 0 ? (r(s, 1, []), s += 1) : c > 0 && (r(s, 0, [l]), o += 1);
  }
  return i;
}
function W4t(t, e, n) {
  const i = DPo(t, e, n),
    r = [],
    s = [];
  for (const o of i) r.push(...t.slice(o.start, o.start + o.deleteCount)), s.push(...o.toInsert);
  return {
    removed: r,
    added: s
  };
}
function zYy(t, e, n) {
  if (n === 0) return [];
  const i = t.slice(0, n).sort(e);
  return VYy(t, e, i, n, t.length), i;
}
function VYy(t, e, n, i, r) {
  for (const s = n.length; i < r; i++) {
    const o = t[i];
    if (e(o, n[s - 1]) < 0) {
      n.pop();
      const a = i$e(n, l => e(o, l) < 0);
      n.splice(a, 0, o);
    }
  }
}
function xm(t) {
  return t.filter(e => !!e);
}
function Pbr(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) t[n] && (t[e] = t[n], e += 1);
  t.length = e;
}
function KYy(t, e, n) {
  t.splice(n, 0, t.splice(e, 1)[0]);
}
function NPo(t) {
  return !Array.isArray(t) || t.length === 0;
}
function TC(t) {
  return Array.isArray(t) && t.length > 0;
}
function Tk(t, e = n => n) {
  const n = new Set();
  return t.filter(i => {
    const r = e(i);
    return n.has(r) ? !1 : (n.add(r), !0);
  });
}
function YYy(t) {
  const e = new Set();
  return n => {
    const i = t(n);
    return e.has(i) ? !1 : (e.add(i), !0);
  };
}
function XYy(t, e, n = (i, r) => i === r) {
  let i = 0;
  for (let r = 0, s = Math.min(t.length, e.length); r < s && n(t[r], e[r]); r++) i++;
  return i;
}
function Cte(t, e) {
  let n = typeof e == "number" ? t : 0;
  typeof e == "number" ? n = t : (n = 0, e = t);
  const i = [];
  if (n <= e) for (let r = n; r < e; r++) i.push(r);else for (let r = n; r > e; r--) i.push(r);
  return i;
}
function cei(t, e, n) {
  return t.reduce((i, r) => (i[e(r)] = n ? n(r) : r, i), Object.create(null));
}
function LPo(t, e) {
  return t.push(e), () => OPo(t, e);
}
function OPo(t, e) {
  const n = t.indexOf(e);
  if (n > -1) return t.splice(n, 1), e;
}
function uei(t, e, n) {
  const i = t.slice(0, e),
    r = t.slice(e);
  return i.concat(n, r);
}
function FPo(t, e) {
  let n;
  if (typeof e == "number") {
    let i = e;
    n = () => {
      const r = Math.sin(i++) * 179426549;
      return r - Math.floor(r);
    };
  } else n = Math.random;
  for (let i = t.length - 1; i > 0; i -= 1) {
    const r = Math.floor(n() * (i + 1)),
      s = t[i];
    t[i] = t[r], t[r] = s;
  }
}
function BPo(t, e) {
  const n = t.indexOf(e);
  n > -1 && (t.splice(n, 1), t.unshift(e));
}
function Mbr(t, e) {
  const n = t.indexOf(e);
  n > -1 && (t.splice(n, 1), t.push(e));
}
function UPo(t, e) {
  for (const n of e) t.push(n);
}
function QYy(t, e) {
  return Array.isArray(t) ? t.map(e) : e(t);
}
function Tte(t) {
  return Array.isArray(t) ? t : [t];
}
function Dbr(t, e, n) {
  const i = tpd(t, e),
    r = t.length,
    s = n.length;
  t.length = r + s;
  for (let o = r - 1; o >= i; o--) t[o + s] = t[o];
  for (let o = 0; o < s; o++) t[o + i] = n[o];
}
function Nbr(t, e, n, i) {
  const r = tpd(t, e);
  let s = t.splice(r, n);
  return s === void 0 && (s = []), Dbr(t, r, i), s;
}
function tpd(t, e) {
  return e < 0 ? Math.max(e + t.length, 0) : Math.min(e, t.length);
}
function x6(t, e) {
  return (n, i) => e(t(n), t(i));
}
function npd(...t) {
  return (e, n) => {
    for (const i of t) {
      const r = i(e, n);
      if (!Ade.isNeitherLessOrGreaterThan(r)) return r;
    }
    return Ade.neitherLessOrGreaterThan;
  };
}
function ipd(t) {
  return (e, n) => -t(e, n);
}
function ZYy(t) {
  return (e, n) => e === void 0 ? n === void 0 ? Ade.neitherLessOrGreaterThan : Ade.lessThan : n === void 0 ? Ade.greaterThan : t(e, n);
}
var Ade,
  Ij,
  rpd,
  sAe,
  Lbr,
  Tpn,
  spd,
  ho = L({
    "arrays.js"() {
      "use strict";

      E(), p4(), bi(), (t => {
        function e(s) {
          return s < 0;
        }
        t.isLessThan = e;
        function n(s) {
          return s <= 0;
        }
        t.isLessThanOrEqual = n;
        function i(s) {
          return s > 0;
        }
        t.isGreaterThan = i;
        function r(s) {
          return s === 0;
        }
        t.isNeitherLessOrGreaterThan = r, t.greaterThan = 1, t.lessThan = -1, t.neitherLessOrGreaterThan = 0;
      })(Ade || (Ade = {})), Ij = (t, e) => t - e, rpd = (t, e) => Ij(t ? 1 : 0, e ? 1 : 0), sAe = class {
        constructor(t) {
          this.items = t, this.firstIdx = 0, this.lastIdx = this.items.length - 1;
        }
        get length() {
          return this.lastIdx - this.firstIdx + 1;
        }
        takeWhile(t) {
          let e = this.firstIdx;
          for (; e < this.items.length && t(this.items[e]);) e++;
          const n = e === this.firstIdx ? null : this.items.slice(this.firstIdx, e);
          return this.firstIdx = e, n;
        }
        takeFromEndWhile(t) {
          let e = this.lastIdx;
          for (; e >= 0 && t(this.items[e]);) e--;
          const n = e === this.lastIdx ? null : this.items.slice(e + 1, this.lastIdx + 1);
          return this.lastIdx = e, n;
        }
        peek() {
          if (this.length !== 0) return this.items[this.firstIdx];
        }
        peekLast() {
          if (this.length !== 0) return this.items[this.lastIdx];
        }
        dequeue() {
          const t = this.items[this.firstIdx];
          return this.firstIdx++, t;
        }
        removeLast() {
          const t = this.items[this.lastIdx];
          return this.lastIdx--, t;
        }
        takeCount(t) {
          const e = this.items.slice(this.firstIdx, this.firstIdx + t);
          return this.firstIdx += t, e;
        }
      }, Lbr = class cgu {
        constructor(e) {
          this.iterate = e;
        }
        forEach(e) {
          this.iterate(n => (e(n), !0));
        }
        toArray() {
          const e = [];
          return this.iterate(n => (e.push(n), !0)), e;
        }
        filter(e) {
          return new cgu(n => this.iterate(i => e(i) ? n(i) : !0));
        }
        map(e) {
          return new cgu(n => this.iterate(i => n(e(i))));
        }
        some(e) {
          let n = !1;
          return this.iterate(i => (n = e(i), !n)), n;
        }
        findFirst(e) {
          let n;
          return this.iterate(i => e(i) ? (n = i, !1) : !0), n;
        }
        findLast(e) {
          let n;
          return this.iterate(i => (e(i) && (n = i), !0)), n;
        }
        findLastMaxBy(e) {
          let n,
            i = !0;
          return this.iterate(r => ((i || Ade.isGreaterThan(e(r, n))) && (i = !1, n = r), !0)), n;
        }
      }, Lbr.empty = new Lbr(t => {}), Tpn = Lbr, spd = class ugu {
        constructor(e) {
          this._indexMap = e;
        }
        static createSortPermutation(e, n) {
          const i = Array.from(e.keys()).sort((r, s) => n(e[r], e[s]));
          return new ugu(i);
        }
        apply(e) {
          return e.map((n, i) => e[this._indexMap[i]]);
        }
        inverse() {
          const e = this._indexMap.slice();
          for (let n = 0; n < this._indexMap.length; n++) e[this._indexMap[n]] = n;
          return new ugu(e);
        }
      };
    }
  });
function G4t(t, e, n) {
  let i = t.get(e);
  return i === void 0 && (i = n, t.set(e, i)), i;
}
function JYy(t) {
  return Array.isArray(t);
}
function jPo(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (!e.has(n) || e.get(n) !== i) return !1;
  for (const [n] of e) if (!t.has(n)) return !1;
  return !0;
}