async function ocb(e, t, n) {
  try {
    const i = ccb(e, t, n),
      r = QCp("resource.xhr", i);
    XCp(n.replay, r);
  } catch (i) {
    Py && Ly.exception(i, "Failed to capture xhr breadcrumb");
  }
}
function acb(e, t) {
  const {
    xhr: n,
    input: i
  } = t;
  if (!n) return;
  const r = nmr(i),
    s = n.getResponseHeader("content-length") ? ZCp(n.getResponseHeader("content-length")) : dcb(n.response, n.responseType);
  r !== void 0 && (e.data.request_body_size = r), s !== void 0 && (e.data.response_body_size = s);
}
function ccb(e, t, n) {
  const i = Date.now(),
    {
      startTimestamp: r = i,
      endTimestamp: s = i,
      input: o,
      xhr: a
    } = t,
    {
      url: c,
      method: l,
      status_code: u = 0,
      request_body_size: h,
      response_body_size: p
    } = e.data;
  if (!c) return null;
  if (!a || !rmr(c, n.networkDetailAllowUrls) || rmr(c, n.networkDetailDenyUrls)) {
    const M = _$n(h),
      D = _$n(p);
    return {
      startTimestamp: r,
      endTimestamp: s,
      url: c,
      method: l,
      statusCode: u,
      request: M,
      response: D
    };
  }
  const g = a[Bre],
    f = g ? _Go(g.request_headers, n.networkRequestHeaders) : {},
    v = _Go(Nes(a), n.networkResponseHeaders),
    [b, y] = n.networkCaptureBodies ? uFt(o, Ly) : [void 0],
    [w, E] = n.networkCaptureBodies ? lcb(a) : [void 0],
    x = Ast(f, h, b),
    A = Ast(v, p, w);
  return {
    startTimestamp: r,
    endTimestamp: s,
    url: c,
    method: l,
    statusCode: u,
    request: y ? imr(x, y) : x,
    response: E ? imr(A, E) : A
  };
}
function lcb(e) {
  const t = [];
  try {
    return [e.responseText];
  } catch (n) {
    t.push(n);
  }
  try {
    return ucb(e.response, e.responseType);
  } catch (n) {
    t.push(n);
  }
  return Py && Ly.warn("Failed to get xhr response body", ...t), [void 0];
}
function ucb(e, t) {
  try {
    if (typeof e == "string") return [e];
    if (e instanceof Document) return [e.body.outerHTML];
    if (t === "json" && e && typeof e == "object") return [JSON.stringify(e)];
    if (!e) return [void 0];
  } catch (n) {
    return Py && Ly.exception(n, "Failed to serialize body", e), [void 0, "BODY_PARSE_ERROR"];
  }
  return Py && Ly.log("Skipping network body because of body type", e), [void 0, "UNPARSEABLE_BODY_TYPE"];
}
function dcb(e, t) {
  try {
    const n = t === "json" && e && typeof e == "object" ? JSON.stringify(e) : e;
    return nmr(n);
  } catch {
    return;
  }
}
function hcb(e) {
  const t = Gu();
  try {
    const {
        networkDetailAllowUrls: n,
        networkDetailDenyUrls: i,
        networkCaptureBodies: r,
        networkRequestHeaders: s,
        networkResponseHeaders: o
      } = e.getOptions(),
      a = {
        replay: e,
        networkDetailAllowUrls: n,
        networkDetailDenyUrls: i,
        networkCaptureBodies: r,
        networkRequestHeaders: s,
        networkResponseHeaders: o
      };
    t && t.on("beforeAddBreadcrumb", (c, l) => pcb(a, c, l));
  } catch {}
}
function pcb(e, t, n) {
  if (t.data) try {
    mcb(t) && fcb(n) && (acb(t, n), ocb(t, n, e)), gcb(t) && vcb(n) && (Xab(t, n), Yab(t, n, e));
  } catch (i) {
    Py && Ly.exception(i, "Error when enriching network breadcrumb");
  }
}
function mcb(e) {
  return e.category === "xhr";
}
function gcb(e) {
  return e.category === "fetch";
}
function fcb(e) {
  return e?.xhr;
}
function vcb(e) {
  return e?.response;
}
function _cb(e) {
  const t = Gu();
  Des(V0p(e)), jmt(jab(e)), Nab(e), hcb(e);
  const n = Wab(e);
  O_i(n), t && (t.on("beforeSendEvent", Pab(e)), t.on("afterSendEvent", Rab(e)), t.on("createDsc", i => {
    const r = e.getSessionId();
    r && e.isEnabled() && e.recordingMode === "session" && e.checkAndHandleExpiredSession() && (i.replay_id = r);
  }), t.on("spanStart", i => {
    e.lastActiveSpan = i;
  }), t.on("spanEnd", i => {
    e.lastActiveSpan = i;
  }), t.on("beforeSendFeedback", async (i, r) => {
    const s = e.getSessionId();
    r?.includeReplay && e.isEnabled() && s && i.contexts?.feedback && (i.contexts.feedback.source === "api" && (await e.sendBufferedReplayOrFlush()), i.contexts.feedback.replay_id = s);
  }), t.on("openFeedbackWidget", async () => {
    await e.sendBufferedReplayOrFlush();
  }));
}
async function bcb(e) {
  try {
    return Promise.all(tmr(e, [ycb(kL.performance.memory)]));
  } catch {
    return [];
  }
}
function ycb(e) {
  const {
      jsHeapSizeLimit: t,
      totalJSHeapSize: n,
      usedJSHeapSize: i
    } = e,
    r = Date.now() / 1e3;
  return {
    type: "memory",
    name: "memory",
    start: r,
    end: r,
    data: {
      memory: {
        jsHeapSizeLimit: t,
        totalJSHeapSize: n,
        usedJSHeapSize: i
      }
    }
  };
}
function Scb(e, t, n) {
  return MFc(e, t, {
    ...n,
    setTimeoutImpl: xvn
  });
}
function kcb() {
  return /iPhone|iPad|iPod/i.test(C$n?.userAgent ?? "") || /Macintosh/i.test(C$n?.userAgent ?? "") && C$n?.maxTouchPoints && C$n?.maxTouchPoints > 1 ? {
    sampling: {
      mousemove: !1
    }
  } : {};
}
function wcb(e) {
  let t = !1;
  return (n, i) => {
    if (!e.checkAndHandleExpiredSession()) {
      Py && Ly.warn("Received replay event after session expired.");
      return;
    }
    const r = i || !t;
    t = !0, e.clickDetector && Zob(e.clickDetector, n), e.addUpdate(() => {
      if (e.recordingMode === "buffer" && r && e.setInitialState(), !gGo(e, n, r)) return !0;
      if (!r) return !1;
      const s = e.session;
      if (Tcb(e, r), e.recordingMode === "buffer" && s && e.eventBuffer && !s.dirty) {
        const o = e.eventBuffer.getEarliestTimestamp();
        o && (Py && Ly.log(`Updating session start time to earliest event in buffer to ${new Date(o)}`), s.started = o, e.getOptions().stickySession && emr(s));
      }
      return s?.previousSessionId || e.recordingMode === "session" && e.flush(), !0;
    });
  };
}
function Ccb(e) {
  const t = e.getOptions();
  return {
    type: $C.Custom,
    timestamp: Date.now(),
    data: {
      tag: "options",
      payload: {
        shouldRecordCanvas: e.isRecordingCanvas(),
        sessionSampleRate: t.sessionSampleRate,
        errorSampleRate: t.errorSampleRate,
        useCompressionOption: t.useCompression,
        blockAllMedia: t.blockAllMedia,
        maskAllText: t.maskAllText,
        maskAllInputs: t.maskAllInputs,
        useCompression: e.eventBuffer ? e.eventBuffer.type === "worker" : !1,
        networkDetailHasUrls: t.networkDetailAllowUrls.length > 0,
        networkCaptureBodies: t.networkCaptureBodies,
        networkRequestHasHeaders: t.networkRequestHeaders.length > 0,
        networkResponseHasHeaders: t.networkResponseHeaders.length > 0
      }
    }
  };
}
function Tcb(e, t) {
  !t || !e.session || e.session.segmentId !== 0 || gGo(e, Ccb(e), !1);
}
function Ecb(e) {
  if (!e) return null;
  try {
    return e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
  } catch {
    return null;
  }
}
function Icb(e, t, n, i) {
  return ZJ(sQr(e, UOt(e), i, n), [[{
    type: "replay_event"
  }, e], [{
    type: "replay_recording",
    length: typeof t == "string" ? new TextEncoder().encode(t).length : t.length
  }, t]]);
}
function xcb({
  recordingData: e,
  headers: t
}) {
  let n;
  const i = `${JSON.stringify(t)}
`;
  if (typeof e == "string") n = `${i}${e}`;else {
    const s = new TextEncoder().encode(i);
    n = new Uint8Array(s.length + e.length), n.set(s), n.set(e, s.length);
  }
  return n;
}
async function Acb({
  client: e,
  scope: t,
  replayId: n,
  event: i
}) {
  const r = typeof e._integrations == "object" && e._integrations !== null && !Array.isArray(e._integrations) ? Object.keys(e._integrations) : void 0,
    s = {
      event_id: n,
      integrations: r
    };
  e.emit("preprocessEvent", i, s);
  const o = await wQr(e.getOptions(), i, s, t, e, fx());
  if (!o) return null;
  e.emit("postprocessEvent", o, s), o.platform = o.platform || "javascript";
  const a = e.getSdkMetadata(),
    {
      name: c,
      version: l,
      settings: u
    } = a?.sdk || {};
  return o.sdk = {
    ...o.sdk,
    name: c || "sentry.javascript.unknown",
    version: l || "0.0.0",
    settings: u
  }, o;
}
async function Rcb({
  recordingData: e,
  replayId: t,
  segmentId: n,
  eventContext: i,
  timestamp: r,
  session: s
}) {
  const o = xcb({
      recordingData: e,
      headers: {
        segment_id: n
      }
    }),
    {
      urls: a,
      errorIds: c,
      traceIds: l,
      initialTimestamp: u
    } = i,
    h = Gu(),
    p = tv(),
    g = h?.getTransport(),
    f = h?.getDsn();
  if (!h || !g || !f || !s.sampled) return Promise.resolve({});
  const v = {
      type: i0p,
      replay_start_timestamp: u / 1e3,
      timestamp: r / 1e3,
      error_ids: c,
      trace_ids: l,
      urls: a,
      replay_id: t,
      segment_id: n,
      replay_type: s.sampled
    },
    b = await Acb({
      scope: p,
      client: h,
      replayId: t,
      event: v
    });
  if (!b) return h.recordDroppedEvent("event_processor", "replay"), Py && Ly.log("An event processor returned `null`, will not send event."), Promise.resolve({});
  delete b.sdkProcessingMetadata;
  const y = Icb(b, o, f, h.getOptions().tunnel);
  let w;
  try {
    w = await g.send(y);
  } catch (x) {
    const A = new Error(omr);
    try {
      A.cause = x;
    } catch {}
    throw A;
  }
  if (typeof w.statusCode == "number" && (w.statusCode < 200 || w.statusCode >= 300)) throw new LGo(w.statusCode);
  const E = tJr({}, w);
  if (eJr(E, "replay")) throw new hmr(E);
  return w;
}
async function t0p(e, t = {
  count: 0,
  interval: l0p
}) {
  const {
    recordingData: n,
    onError: i
  } = e;
  if (n.length) try {
    return await Rcb(e), !0;
  } catch (r) {
    if (r instanceof LGo || r instanceof hmr) throw r;
    if (L_i("Replays", {
      _retryCount: t.count
    }), i && i(r), t.count >= u0p) {
      const s = new Error(`${omr} - max retries exceeded`);
      try {
        s.cause = r;
      } catch {}
      throw s;
    }
    return t.interval *= ++t.count, new Promise((s, o) => {
      xvn(async () => {
        try {
          await t0p(e, t), s(!0);
        } catch (a) {
          o(a);
        }
      }, t.interval);
    });
  }
}
function Mcb(e, t, n) {
  const i = new Map(),
    r = a => {
      const c = a - n;
      i.forEach((l, u) => {
        u < c && i.delete(u);
      });
    },
    s = () => [...i.values()].reduce((a, c) => a + c, 0);
  let o = !1;
  return (...a) => {
    const c = Math.floor(Date.now() / 1e3);
    if (r(c), s() >= t) {
      const u = o;
      return o = !0, u ? Z0p : NGo;
    }
    o = !1;
    const l = i.get(c) || 0;
    return i.set(c, l + 1), e(...a);
  };
}
function b$n(e, t) {
  return [...e, ...t].join(",");
}
function Dcb({
  mask: e,
  unmask: t,
  block: n,
  unblock: i,
  ignore: r
}) {
  const s = ["base", "iframe[srcdoc]:not([src])"],
    o = b$n(e, [".sentry-mask", "[data-sentry-mask]"]),
    a = b$n(t, []);
  return {
    maskTextSelector: o,
    unmaskTextSelector: a,
    blockSelector: b$n(n, [".sentry-block", "[data-sentry-block]", ...s]),
    unblockSelector: b$n(i, []),
    ignoreSelector: b$n(r, [".sentry-ignore", "[data-sentry-ignore]", 'input[type="file"]'])
  };
}
function Pcb({
  el: e,
  key: t,
  maskAttributes: n,
  maskAllText: i,
  privacyOptions: r,
  value: s
}) {
  return !i || r.unmaskTextSelector && e.matches(r.unmaskTextSelector) ? s : n.includes(t) || t === "value" && e.tagName === "INPUT" && ["submit", "button"].includes(e.getAttribute("type") || "") ? s.replace(/[\S]/g, "*") : s;
}
function Lcb(e, t) {
  const n = t.getOptions(),
    i = {
      sessionSampleRate: 0,
      errorSampleRate: 0,
      ...e
    },
    r = kKe(n.replaysSessionSampleRate),
    s = kKe(n.replaysOnErrorSampleRate);
  return r == null && s == null && ORe(() => {
    console.warn("Replay is disabled because neither `replaysSessionSampleRate` nor `replaysOnErrorSampleRate` are set.");
  }), r != null && (i.sessionSampleRate = r), s != null && (i.errorSampleRate = s), i;
}
function n0p(e) {
  return [...J0p, ...e.map(t => t.toLowerCase())];
}
function Ncb() {
  return Gu()?.getIntegrationByName("Replay");
}