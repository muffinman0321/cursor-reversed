function jTv(t, e) {
  if (!e) return null;
  const {
    startTimestamp: n,
    endTimestamp: i,
    url: r,
    method: s,
    statusCode: o,
    request: a,
    response: l
  } = e;
  return {
    type: t,
    start: n / 1e3,
    end: i / 1e3,
    name: r,
    data: {
      method: s,
      statusCode: o,
      request: a,
      response: l
    }
  };
}
function f4i(t) {
  return {
    headers: {},
    size: t,
    _meta: {
      warnings: ["URL_SKIPPED"]
    }
  };
}
function FRt(t, e, n) {
  if (!e && Object.keys(t).length === 0) return;
  if (!e) return {
    headers: t
  };
  if (!n) return {
    headers: t,
    size: e
  };
  const i = {
      headers: t,
      size: e
    },
    {
      body: r,
      warnings: s
    } = H2w(n);
  return i.body = r, s?.length && (i._meta = {
    warnings: s
  }), i;
}
function XJl(t, e) {
  return Object.entries(t).reduce((n, [i, r]) => {
    const s = i.toLowerCase();
    return e.includes(s) && t[i] && (n[s] = r), n;
  }, {});
}
function H2w(t) {
  if (!t || typeof t != "string") return {
    body: t
  };
  const e = t.length > QJl,
    n = W2w(t);
  if (e) {
    const i = t.slice(0, QJl);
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
      body: JSON.parse(t)
    };
  } catch {}
  return {
    body: t
  };
}
function W2w(t) {
  const e = t[0],
    n = t[t.length - 1];
  return e === "[" && n === "]" || e === "{" && n === "}";
}
function dPs(t, e) {
  const n = G2w(t);
  return kte(n, e);
}
function G2w(t, e = y5.document.baseURI) {
  if (t.startsWith("http://") || t.startsWith("https://") || t.startsWith(y5.location.origin)) return t;
  const n = new URL(t, e);
  if (n.origin !== new URL(e).origin) return t;
  const i = n.href;
  return !t.endsWith("/") && i.endsWith("/") ? i.slice(0, -1) : i;
}
async function q2w(t, e, n) {
  try {
    const i = await V2w(t, e, n),
      r = jTv("resource.fetch", i);
    BTv(n.replay, r);
  } catch (i) {
    a0 && l0.exception(i, "Failed to capture fetch breadcrumb");
  }
}
function z2w(t, e) {
  const {
      input: n,
      response: i
    } = e,
    r = n ? Cbr(n) : void 0,
    s = cPs(r),
    o = i ? UTv(i.headers.get("content-length")) : void 0;
  s !== void 0 && (t.data.request_body_size = s), o !== void 0 && (t.data.response_body_size = o);
}
async function V2w(t, e, n) {
  const i = Date.now(),
    {
      startTimestamp: r = i,
      endTimestamp: s = i
    } = e,
    {
      url: o,
      method: a,
      status_code: l = 0,
      request_body_size: c,
      response_body_size: u
    } = t.data,
    d = dPs(o, n.networkDetailAllowUrls) && !dPs(o, n.networkDetailDenyUrls),
    h = d ? K2w(n, e.input, c) : f4i(c),
    p = await Y2w(d, n, e.response, u);
  return {
    startTimestamp: r,
    endTimestamp: s,
    url: o,
    method: a,
    statusCode: l,
    request: h,
    response: p
  };
}
function K2w({
  networkCaptureBodies: t,
  networkRequestHeaders: e
}, n, i) {
  const r = n ? Z2w(n, e) : {};
  if (!t) return FRt(r, i, void 0);
  const s = Cbr(n),
    [o, a] = Spn(s, l0),
    l = FRt(r, i, o);
  return a ? uPs(l, a) : l;
}
async function Y2w(t, {
  networkCaptureBodies: e,
  networkResponseHeaders: n
}, i, r) {
  if (!t && r !== void 0) return f4i(r);
  const s = i ? $Tv(i.headers, n) : {};
  if (!i || !e && r !== void 0) return FRt(s, r, void 0);
  const [o, a] = await Q2w(i),
    l = X2w(o, {
      networkCaptureBodies: e,
      responseBodySize: r,
      captureDetails: t,
      headers: s
    });
  return a ? uPs(l, a) : l;
}
function X2w(t, {
  networkCaptureBodies: e,
  responseBodySize: n,
  captureDetails: i,
  headers: r
}) {
  try {
    const s = t?.length && n === void 0 ? cPs(t) : n;
    return i ? e ? FRt(r, s, t) : FRt(r, s, void 0) : f4i(s);
  } catch (s) {
    return a0 && l0.exception(s, "Failed to serialize response body"), FRt(r, n, void 0);
  }
}
async function Q2w(t) {
  const e = J2w(t);
  if (!e) return [void 0, "BODY_PARSE_ERROR"];
  try {
    return [await ePw(e)];
  } catch (n) {
    return n instanceof Error && n.message.indexOf("Timeout") > -1 ? (a0 && l0.warn("Parsing text body from response timed out"), [void 0, "BODY_PARSE_TIMEOUT"]) : (a0 && l0.exception(n, "Failed to get text body from response"), [void 0, "BODY_PARSE_ERROR"]);
  }
}
function $Tv(t, e) {
  const n = {};
  return e.forEach(i => {
    t.get(i) && (n[i] = t.get(i));
  }), n;
}
function Z2w(t, e) {
  return t.length === 1 && typeof t[0] != "string" ? HTv(t[0], e) : t.length === 2 ? HTv(t[1], e) : {};
}
function HTv(t, e) {
  if (!t) return {};
  const n = t.headers;
  return n ? n instanceof Headers ? $Tv(n, e) : Array.isArray(n) ? {} : XJl(n, e) : {};
}
function J2w(t) {
  try {
    return t.clone();
  } catch (e) {
    a0 && l0.exception(e, "Failed to clone response body");
  }
}
function ePw(t) {
  return new Promise((e, n) => {
    const i = rei(() => n(new Error("Timeout while trying to read response body")), 500);
    tPw(t).then(r => e(r), r => n(r)).finally(() => clearTimeout(i));
  });
}
async function tPw(t) {
  return await t.text();
}
async function nPw(t, e, n) {
  try {
    const i = rPw(t, e, n),
      r = jTv("resource.xhr", i);
    BTv(n.replay, r);
  } catch (i) {
    a0 && l0.exception(i, "Failed to capture xhr breadcrumb");
  }
}
function iPw(t, e) {
  const {
    xhr: n,
    input: i
  } = e;
  if (!n) return;
  const r = cPs(i),
    s = n.getResponseHeader("content-length") ? UTv(n.getResponseHeader("content-length")) : aPw(n.response, n.responseType);
  r !== void 0 && (t.data.request_body_size = r), s !== void 0 && (t.data.response_body_size = s);
}
function rPw(t, e, n) {
  const i = Date.now(),
    {
      startTimestamp: r = i,
      endTimestamp: s = i,
      input: o,
      xhr: a
    } = e,
    {
      url: l,
      method: c,
      status_code: u = 0,
      request_body_size: d,
      response_body_size: h
    } = t.data;
  if (!l) return null;
  if (!a || !dPs(l, n.networkDetailAllowUrls) || dPs(l, n.networkDetailDenyUrls)) {
    const T = f4i(d),
      I = f4i(h);
    return {
      startTimestamp: r,
      endTimestamp: s,
      url: l,
      method: c,
      statusCode: u,
      request: T,
      response: I
    };
  }
  const p = a[rve],
    f = p ? XJl(p.request_headers, n.networkRequestHeaders) : {},
    g = XJl(TPo(a), n.networkResponseHeaders),
    [_, b] = n.networkCaptureBodies ? Spn(o, l0) : [void 0],
    [y, S] = n.networkCaptureBodies ? sPw(a) : [void 0],
    k = FRt(f, d, _),
    w = FRt(g, h, y);
  return {
    startTimestamp: r,
    endTimestamp: s,
    url: l,
    method: c,
    statusCode: u,
    request: b ? uPs(k, b) : k,
    response: S ? uPs(w, S) : w
  };
}
function sPw(t) {
  const e = [];
  try {
    return [t.responseText];
  } catch (n) {
    e.push(n);
  }
  try {
    return oPw(t.response, t.responseType);
  } catch (n) {
    e.push(n);
  }
  return a0 && l0.warn("Failed to get xhr response body", ...e), [void 0];
}
function oPw(t, e) {
  try {
    if (typeof t == "string") return [t];
    if (t instanceof Document) return [t.body.outerHTML];
    if (e === "json" && t && typeof t == "object") return [JSON.stringify(t)];
    if (!t) return [void 0];
  } catch (n) {
    return a0 && l0.exception(n, "Failed to serialize body", t), [void 0, "BODY_PARSE_ERROR"];
  }
  return a0 && l0.log("Skipping network body because of body type", t), [void 0, "UNPARSEABLE_BODY_TYPE"];
}
function aPw(t, e) {
  try {
    const n = e === "json" && t && typeof t == "object" ? JSON.stringify(t) : t;
    return cPs(n);
  } catch {
    return;
  }
}
function lPw(t) {
  const e = lh();
  try {
    const {
        networkDetailAllowUrls: n,
        networkDetailDenyUrls: i,
        networkCaptureBodies: r,
        networkRequestHeaders: s,
        networkResponseHeaders: o
      } = t.getOptions(),
      a = {
        replay: t,
        networkDetailAllowUrls: n,
        networkDetailDenyUrls: i,
        networkCaptureBodies: r,
        networkRequestHeaders: s,
        networkResponseHeaders: o
      };
    e && e.on("beforeAddBreadcrumb", (l, c) => cPw(a, l, c));
  } catch {}
}
function cPw(t, e, n) {
  if (e.data) try {
    uPw(e) && hPw(n) && (iPw(e, n), nPw(e, n, t)), dPw(e) && pPw(n) && (z2w(e, n), q2w(e, n, t));
  } catch (i) {
    a0 && l0.exception(i, "Error when enriching network breadcrumb");
  }
}
function uPw(t) {
  return t.category === "xhr";
}
function dPw(t) {
  return t.category === "fetch";
}
function hPw(t) {
  return t?.xhr;
}
function pPw(t) {
  return t?.response;
}
function mPw(t) {
  const e = lh();
  kPo(DEv(t)), j4t(j2w(t)), P2w(t), lPw(t);
  const n = B2w(t);
  S_r(n), e && (e.on("beforeSendEvent", A2w(t)), e.on("afterSendEvent", E2w(t)), e.on("createDsc", i => {
    const r = t.getSessionId();
    r && t.isEnabled() && t.recordingMode === "session" && t.checkAndHandleExpiredSession() && (i.replay_id = r);
  }), e.on("spanStart", i => {
    t.lastActiveSpan = i;
  }), e.on("spanEnd", i => {
    t.lastActiveSpan = i;
  }), e.on("beforeSendFeedback", async (i, r) => {
    const s = t.getSessionId();
    r?.includeReplay && t.isEnabled() && s && i.contexts?.feedback && (i.contexts.feedback.source === "api" && (await t.sendBufferedReplayOrFlush()), i.contexts.feedback.replay_id = s);
  }), e.on("openFeedbackWidget", async () => {
    await t.sendBufferedReplayOrFlush();
  }));
}
async function fPw(t) {
  try {
    return Promise.all(lPs(t, [gPw(y5.performance.memory)]));
  } catch {
    return [];
  }
}
function gPw(t) {
  const {
      jsHeapSizeLimit: e,
      totalJSHeapSize: n,
      usedJSHeapSize: i
    } = t,
    r = Date.now() / 1e3;
  return {
    type: "memory",
    name: "memory",
    start: r,
    end: r,
    data: {
      memory: {
        jsHeapSizeLimit: e,
        totalJSHeapSize: n,
        usedJSHeapSize: i
      }
    }
  };
}
function vPw(t, e, n) {
  return wld(t, e, {
    ...n,
    setTimeoutImpl: rei
  });
}
function _Pw() {
  return /iPhone|iPad|iPod/i.test(S4i?.userAgent ?? "") || /Macintosh/i.test(S4i?.userAgent ?? "") && S4i?.maxTouchPoints && S4i?.maxTouchPoints > 1 ? {
    sampling: {
      mousemove: !1
    }
  } : {};
}
function bPw(t) {
  let e = !1;
  return (n, i) => {
    if (!t.checkAndHandleExpiredSession()) {
      a0 && l0.warn("Received replay event after session expired.");
      return;
    }
    const r = i || !e;
    e = !0, t.clickDetector && VRw(t.clickDetector, n), t.addUpdate(() => {
      if (t.recordingMode === "buffer" && r && t.setInitialState(), !VJl(t, n, r)) return !0;
      if (!r) return !1;
      const s = t.session;
      if (SPw(t, r), t.recordingMode === "buffer" && s && t.eventBuffer && !s.dirty) {
        const o = t.eventBuffer.getEarliestTimestamp();
        o && (a0 && l0.log(`Updating session start time to earliest event in buffer to ${new Date(o)}`), s.started = o, t.getOptions().stickySession && aPs(s));
      }
      return s?.previousSessionId || t.recordingMode === "session" && t.flush(), !0;
    });
  };
}
function yPw(t) {
  const e = t.getOptions();
  return {
    type: jE.Custom,
    timestamp: Date.now(),
    data: {
      tag: "options",
      payload: {
        shouldRecordCanvas: t.isRecordingCanvas(),
        sessionSampleRate: e.sessionSampleRate,
        errorSampleRate: e.errorSampleRate,
        useCompressionOption: e.useCompression,
        blockAllMedia: e.blockAllMedia,
        maskAllText: e.maskAllText,
        maskAllInputs: e.maskAllInputs,
        useCompression: t.eventBuffer ? t.eventBuffer.type === "worker" : !1,
        networkDetailHasUrls: e.networkDetailAllowUrls.length > 0,
        networkCaptureBodies: e.networkCaptureBodies,
        networkRequestHasHeaders: e.networkRequestHeaders.length > 0,
        networkResponseHasHeaders: e.networkResponseHeaders.length > 0
      }
    }
  };
}
function SPw(t, e) {
  !e || !t.session || t.session.segmentId !== 0 || VJl(t, yPw(t), !1);
}
function kPw(t) {
  if (!t) return null;
  try {
    return t.nodeType === t.ELEMENT_NODE ? t : t.parentElement;
  } catch {
    return null;
  }
}
function wPw(t, e, n, i) {
  return Tde(YAo(t, Xhn(t), i, n), [[{
    type: "replay_event"
  }, t], [{
    type: "replay_recording",
    length: typeof e == "string" ? new TextEncoder().encode(e).length : e.length
  }, e]]);
}
function CPw({
  recordingData: t,
  headers: e
}) {
  let n;
  const i = `${JSON.stringify(e)}
`;
  if (typeof t == "string") n = `${i}${t}`;else {
    const s = new TextEncoder().encode(i);
    n = new Uint8Array(s.length + t.length), n.set(s), n.set(t, s.length);
  }
  return n;
}
async function TPw({
  client: t,
  scope: e,
  replayId: n,
  event: i
}) {
  const r = typeof t._integrations == "object" && t._integrations !== null && !Array.isArray(t._integrations) ? Object.keys(t._integrations) : void 0,
    s = {
      event_id: n,
      integrations: r
    };
  t.emit("preprocessEvent", i, s);
  const o = await pRo(t.getOptions(), i, s, e, t, sM());
  if (!o) return null;
  t.emit("postprocessEvent", o, s), o.platform = o.platform || "javascript";
  const a = t.getSdkMetadata(),
    {
      name: l,
      version: c,
      settings: u
    } = a?.sdk || {};
  return o.sdk = {
    ...o.sdk,
    name: l || "sentry.javascript.unknown",
    version: c || "0.0.0",
    settings: u
  }, o;
}
async function EPw({
  recordingData: t,
  replayId: e,
  segmentId: n,
  eventContext: i,
  timestamp: r,
  session: s
}) {
  const o = CPw({
      recordingData: t,
      headers: {
        segment_id: n
      }
    }),
    {
      urls: a,
      errorIds: l,
      traceIds: c,
      initialTimestamp: u
    } = i,
    d = lh(),
    h = qb(),
    p = d?.getTransport(),
    f = d?.getDsn();
  if (!d || !p || !f || !s.sampled) return Promise.resolve({});
  const g = {
      type: qTv,
      replay_start_timestamp: u / 1e3,
      timestamp: r / 1e3,
      error_ids: l,
      trace_ids: c,
      urls: a,
      replay_id: e,
      segment_id: n,
      replay_type: s.sampled
    },
    _ = await TPw({
      scope: h,
      client: d,
      replayId: e,
      event: g
    });
  if (!_) return d.recordDroppedEvent("event_processor", "replay"), a0 && l0.log("An event processor returned `null`, will not send event."), Promise.resolve({});
  delete _.sdkProcessingMetadata;
  const b = wPw(_, o, f, d.getOptions().tunnel);
  let y;
  try {
    y = await p.send(b);
  } catch (k) {
    const w = new Error(pPs);
    try {
      w.cause = k;
    } catch {}
    throw w;
  }
  if (typeof y.statusCode == "number" && (y.statusCode < 200 || y.statusCode >= 300)) throw new hec(y.statusCode);
  const S = qRo({}, y);
  if (GRo(S, "replay")) throw new bPs(S);
  return y;
}
async function WTv(t, e = {
  count: 0,
  interval: QTv
}) {
  const {
    recordingData: n,
    onError: i
  } = t;
  if (n.length) try {
    return await EPw(t), !0;
  } catch (r) {
    if (r instanceof hec || r instanceof bPs) throw r;
    if (b_r("Replays", {
      _retryCount: e.count
    }), i && i(r), e.count >= ZTv) {
      const s = new Error(`${pPs} - max retries exceeded`);
      try {
        s.cause = r;
      } catch {}
      throw s;
    }
    return e.interval *= ++e.count, new Promise((s, o) => {
      rei(async () => {
        try {
          await WTv(t, e), s(!0);
        } catch (a) {
          o(a);
        }
      }, e.interval);
    });
  }
}
function IPw(t, e, n) {
  const i = new Map(),
    r = a => {
      const l = a - n;
      i.forEach((c, u) => {
        u < l && i.delete(u);
      });
    },
    s = () => [...i.values()].reduce((a, l) => a + l, 0);
  let o = !1;
  return (...a) => {
    const l = Math.floor(Date.now() / 1e3);
    if (r(l), s() >= e) {
      const u = o;
      return o = !0, u ? UEv : pec;
    }
    o = !1;
    const c = i.get(l) || 0;
    return i.set(l, c + 1), t(...a);
  };
}
function g4i(t, e) {
  return [...t, ...e].join(",");
}
function xPw({
  mask: t,
  unmask: e,
  block: n,
  unblock: i,
  ignore: r
}) {
  const s = ["base", "iframe[srcdoc]:not([src])"],
    o = g4i(t, [".sentry-mask", "[data-sentry-mask]"]),
    a = g4i(e, []);
  return {
    maskTextSelector: o,
    unmaskTextSelector: a,
    blockSelector: g4i(n, [".sentry-block", "[data-sentry-block]", ...s]),
    unblockSelector: g4i(i, []),
    ignoreSelector: g4i(r, [".sentry-ignore", "[data-sentry-ignore]", 'input[type="file"]'])
  };
}
function APw({
  el: t,
  key: e,
  maskAttributes: n,
  maskAllText: i,
  privacyOptions: r,
  value: s
}) {
  return !i || r.unmaskTextSelector && t.matches(r.unmaskTextSelector) ? s : n.includes(e) || e === "value" && t.tagName === "INPUT" && ["submit", "button"].includes(t.getAttribute("type") || "") ? s.replace(/[\S]/g, "*") : s;
}
function RPw(t, e) {
  const n = e.getOptions(),
    i = {
      sessionSampleRate: 0,
      errorSampleRate: 0,
      ...t
    },
    r = M_t(n.replaysSessionSampleRate),
    s = M_t(n.replaysOnErrorSampleRate);
  return r == null && s == null && Wje(() => {
    console.warn("Replay is disabled because neither `replaysSessionSampleRate` nor `replaysOnErrorSampleRate` are set.");
  }), r != null && (i.sessionSampleRate = r), s != null && (i.errorSampleRate = s), i;
}
function GTv(t) {
  return [...$Ev, ...t.map(e => e.toLowerCase())];
}
function PPw() {
  return lh()?.getIntegrationByName("Replay");
}