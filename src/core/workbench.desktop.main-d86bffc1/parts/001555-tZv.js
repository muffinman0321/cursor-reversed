function tZv(e) {
  const t = new Wo("invalid end stream", ps.Unknown);
  let n;
  try {
    n = JSON.parse(typeof e == "string" ? e : new TextDecoder().decode(e));
  } catch {
    throw t;
  }
  if (typeof n != "object" || n == null || Array.isArray(n)) throw t;
  const i = new Headers();
  if ("metadata" in n) {
    if (typeof n.metadata != "object" || n.metadata == null || Array.isArray(n.metadata)) throw t;
    for (const [s, o] of Object.entries(n.metadata)) {
      if (!Array.isArray(o) || o.some(a => typeof a != "string")) throw t;
      for (const a of o) i.append(s, a);
    }
  }
  const r = "error" in n && n.error != null ? Deh(n.error, i, t) : void 0;
  return {
    metadata: i,
    error: r
  };
}
function nZv(e, t, n) {
  const i = {};
  t !== void 0 && (i.error = eZv(t, n), e = ceh(e, t.metadata));
  let r = !1;
  const s = {};
  return e.forEach((o, a) => {
    r = !0, s[a] = [o];
  }), r && (i.metadata = s), i;
}
function iZv(e) {
  const t = new TextEncoder();
  return {
    serialize(n) {
      try {
        const i = nZv(n.metadata, n.error, e),
          r = JSON.stringify(i);
        return t.encode(r);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Wo(`failed to serialize EndStreamResponse: ${r}`, ps.Internal);
      }
    },
    parse(n) {
      try {
        return tZv(n);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Wo(`failed to parse EndStreamResponse: ${r}`, ps.InvalidArgument);
      }
    }
  };
}
var Peh,
  Leh = W({
    "end-stream.js"() {
      "use strict";

      I(), ufo(), ZKi(), uL(), UM(), Peh = 2;
    }
  }),
  e3n,
  dfo,
  qCt,
  hfo,
  pfo,
  Neh,
  Oeh,
  mfo,
  Feh,
  zCt = W({
    "headers.js"() {
      "use strict";

      I(), e3n = "Content-Type", dfo = "Content-Length", qCt = "Content-Encoding", hfo = "Connect-Content-Encoding", pfo = "Accept-Encoding", Neh = "Connect-Accept-Encoding", Oeh = "Connect-Timeout-Ms", mfo = "Connect-Protocol-Version", Feh = "User-Agent";
    }
  });
function rZv(e) {
  switch (e) {
    case 400:
      return ps.Internal;
    case 401:
      return ps.Unauthenticated;
    case 403:
      return ps.PermissionDenied;
    case 404:
      return ps.Unimplemented;
    case 429:
      return ps.Unavailable;
    case 502:
      return ps.Unavailable;
    case 503:
      return ps.Unavailable;
    case 504:
      return ps.Unavailable;
    default:
      return ps.Unknown;
  }
}
var Beh = W({
    "http-status.js"() {
      "use strict";

      I(), UM();
    }
  }),
  sZv = W({
    "parse-timeout.js"() {
      "use strict";

      I(), UM(), uL();
    }
  }),
  Ueh = W({
    "query-params.js"() {
      "use strict";

      I();
    }
  });
function oZv(e) {
  const t = new Headers(),
    n = new Headers();
  return e.forEach((i, r) => {
    r.toLowerCase().startsWith("trailer-") ? n.append(r.substring(8), i) : t.append(r, i);
  }), [t, n];
}
var $eh = W({
    "trailer-mux.js"() {
      "use strict";

      I();
    }
  }),
  gfo,
  ffo = W({
    "version.js"() {
      "use strict";

      I(), zCt(), Ueh(), uL(), UM(), gfo = "1";
    }
  }),
  aZv = W({
    "handler-factory.js"() {
      "use strict";

      I(), yi(), UM(), uL(), dVt(), lfo(), Leh(), ufo(), zCt(), Beh(), sZv(), Ueh(), $eh(), ffo(), qFn(), ZFn(), JFn(), QFn(), int(), YFn(), XFn(), nYi();
    }
  }),
  Heh = W({
    "router.js"() {
      "use strict";

      I(), uL(), UM(), dVt(), YXv(), ZXv(), aZv(), JFn();
    }
  }),
  cZv = W({
    "cors.js"() {
      "use strict";

      I(), zCt(), eYi(), feh();
    }
  });
function lZv(e, t, n, i, r) {
  const s = new Headers(i ?? {});
  return n !== void 0 && s.set(Oeh, `${n}`), s.set(e3n, e == se.Unary ? t ? xeh : Aeh : t ? Reh : Meh), s.set(mfo, gfo), r && s.set(Feh, "CONNECT_ES_USER_AGENT"), s;
}
function Weh(e, t, n, i, r, s, o) {
  const a = lZv(e, t, n, i, o);
  if (s != null) {
    const c = e == se.Unary ? qCt : hfo;
    a.set(c, s.name);
  }
  if (r.length > 0) {
    const c = e == se.Unary ? pfo : Neh;
    a.set(c, r.map(l => l.name).join(","));
  }
  return a;
}
var uZv = W({
  "request-header.js"() {
    "use strict";

    I(), yi(), zCt(), ffo(), lfo();
  }
});
function dZv(e, t, n, i) {
  const r = i.get(e3n),
    s = QXv(r);
  if (n !== 200) {
    const a = new Wo(`HTTP ${n}`, rZv(n), i);
    if (e == se.Unary && s && !s.binary) return {
      isUnaryError: !0,
      unaryError: a
    };
    throw a;
  }
  const o = {
    binary: t,
    stream: e !== se.Unary
  };
  if (s?.binary !== o.binary || s.stream !== o.stream) throw new Wo(`unsupported content type ${r}`, s === void 0 ? ps.Unknown : ps.Internal, i);
  return {
    isUnaryError: !1
  };
}
function Geh(e, t, n, i, r) {
  let s;
  const o = r.get(e == se.Unary ? qCt : hfo);
  if (o != null && o.toLowerCase() !== "identity" && (s = t.find(a => a.name === o), !s)) throw new Wo(`unsupported response encoding "${o}"`, ps.Internal, r);
  return {
    compression: s,
    ...dZv(e, n, i, r)
  };
}
var hZv = W({
  "validate-response.js"() {
    "use strict";

    I(), yi(), UM(), Beh(), uL(), lfo(), zCt();
  }
});
function pZv(e, t) {
  return t ? qXe.enc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(e));
}
function mZv(e, t, n) {
  let i = `?connect=v${gfo}`;
  const r = e.header.get(e3n);
  r?.indexOf(vfo) === 0 && (i += "&encoding=" + encodeURIComponent(r.slice(vfo.length)));
  const s = e.header.get(qCt);
  s !== null && s !== "identity" && (i += "&compression=" + encodeURIComponent(s), n = !0), n && (i += "&base64=1"), i += "&message=" + pZv(t, n);
  const o = e.url + i,
    a = new Headers(e.header);
  return [mfo, e3n, dfo, qCt, pfo].forEach(c => a.delete(c)), {
    ...e,
    init: {
      ...e.init,
      method: "GET"
    },
    url: o,
    header: a
  };
}
var vfo,
  gZv = W({
    "get-request.js"() {
      "use strict";

      I(), yi(), zCt(), ffo(), vfo = "application/";
    }
  });
function fZv(e) {
  const t = keh(e.next, e.interceptors),
    [n, i, r] = jeh(e),
    s = {
      ...e.req,
      message: yeh(e.req.method.I, e.req.message),
      signal: n
    };
  return t(s).then(o => (r(), o), i);
}
function vZv(e) {
  const t = keh(e.next, e.interceptors),
    [n, i, r] = jeh(e),
    s = {
      ...e.req,
      message: zXv(e.req.method.I, e.req.message),
      signal: n
    };
  let o = !1;
  return n.addEventListener("abort", function () {
    const a = e.req.message[Symbol.asyncIterator]();
    o || a.throw?.(this.reason).catch(() => {}), a.return?.().catch(() => {});
  }), t(s).then(a => ({
    ...a,
    message: {
      [Symbol.asyncIterator]() {
        const c = a.message[Symbol.asyncIterator]();
        return {
          next() {
            return c.next().then(l => (l.done == !0 && (o = !0, r()), l), i);
          }
        };
      }
    }
  }), i);
}
function jeh(e) {
  const {
      signal: t,
      cleanup: n
    } = WXv(e.timeoutMs),
    i = HXv(e.signal, t);
  return [i.signal, function (s) {
    const o = Wo.from(t.aborted ? geh(t) : s);
    return i.abort(o), n(), Promise.reject(o);
  }, function () {
    n(), i.abort();
  }];
}
var Veh = W({
  "run-call.js"() {
    "use strict";

    I(), weh(), uL(), JKi(), Seh();
  }
});
function _Zv(e) {
  return {
    async unary(t, n, i, r, s, o, a) {
      const c = Ceh(n, e.binaryOptions, e.jsonOptions, e);
      return r = r === void 0 ? e.defaultTimeoutMs : r <= 0 ? void 0 : r, await fZv({
        interceptors: e.interceptors,
        signal: i,
        timeoutMs: r,
        req: {
          stream: !1,
          service: t,
          method: n,
          url: beh(e.baseUrl, t, n),
          init: {},
          header: Weh(n.kind, e.useBinaryFormat, r, s, e.acceptCompression, e.sendCompression, !0),
          contextValues: a ?? afo(),
          message: o
        },
        next: async l => {
          let u = c.getI(e.useBinaryFormat).serialize(l.message);
          e.sendCompression && u.byteLength > e.compressMinBytes ? (u = await e.sendCompression.compress(u), l.header.set(qCt, e.sendCompression.name)) : l.header.delete(qCt);
          const h = e.useHttpGet === !0 && n.idempotency === ams.NoSideEffects;
          let p;
          h ? l = mZv(l, u, e.useBinaryFormat) : p = heh([u]);
          const g = await e.httpClient({
              url: l.url,
              method: l.init.method ?? "POST",
              header: l.header,
              signal: l.signal,
              body: p
            }),
            {
              compression: f,
              isUnaryError: v,
              unaryError: b
            } = Geh(n.kind, e.acceptCompression, e.useBinaryFormat, g.status, g.header),
            [y, w] = oZv(g.header);
          let E = await kXv(g.body, CXv(e.readMaxBytes, g.header.get(dfo)), {
            propagateDownStreamError: !1
          });
          if (f && (E = await f.decompress(E, e.readMaxBytes)), v) throw JXv(E, ceh(y, w), b);
          return {
            stream: !1,
            service: t,
            method: n,
            header: y,
            message: c.getO(e.useBinaryFormat).parse(E),
            trailer: w
          };
        }
      });
    },
    async stream(t, n, i, r, s, o, a) {
      const c = Ceh(n, e.binaryOptions, e.jsonOptions, e),
        l = iZv(e.jsonOptions);
      return r = r === void 0 ? e.defaultTimeoutMs : r <= 0 ? void 0 : r, vZv({
        interceptors: e.interceptors,
        signal: i,
        timeoutMs: r,
        req: {
          stream: !0,
          service: t,
          method: n,
          url: beh(e.baseUrl, t, n),
          init: {
            method: "POST",
            redirect: "error",
            mode: "cors"
          },
          header: Weh(n.kind, e.useBinaryFormat, r, s, e.acceptCompression, e.sendCompression, !0),
          contextValues: a ?? afo(),
          message: o
        },
        next: async u => {
          const h = await e.httpClient({
              url: u.url,
              method: "POST",
              header: u.header,
              signal: u.signal,
              body: ofo(u.message, EXv(c.getI(e.useBinaryFormat)), xXv(e.sendCompression, e.compressMinBytes), RXv(), {
                propagateDownStreamError: !0
              })
            }),
            {
              compression: p
            } = Geh(n.kind, e.acceptCompression, e.useBinaryFormat, h.status, h.header),
            g = {
              ...u,
              header: h.header,
              trailer: new Headers(),
              message: ofo(h.body, MXv(e.readMaxBytes), AXv(p ?? null, e.readMaxBytes), IXv(c.getO(e.useBinaryFormat), Peh, l), async function* (f) {
                let v = !1;
                for await (const b of f) {
                  if (b.end) {
                    if (v) throw new Wo("protocol error: received extra EndStreamResponse", ps.InvalidArgument);
                    if (v = !0, b.value.error) {
                      const y = b.value.error;
                      throw h.header.forEach((w, E) => {
                        y.metadata.append(E, w);
                      }), y;
                    }
                    b.value.metadata.forEach((y, w) => g.trailer.set(w, y));
                    continue;
                  }
                  if (v) throw new Wo("protocol error: received extra message after EndStreamResponse", ps.InvalidArgument);
                  yield b.value;
                }
                if (!v) throw new Wo("protocol error: missing EndStreamResponse", ps.InvalidArgument);
              }, {
                propagateDownStreamError: !0
              })
            };
          return g;
        }
      });
    }
  };
}
var qeh = W({
    "transport.js"() {
      "use strict";

      I(), yi(), uZv(), zCt(), hZv(), $eh(), ufo(), Leh(), gZv(), UM(), uL(), ZKi(), int(), XFn(), Veh(), ZFn(), cfo();
    }
  }),
  zeh = W({
    "universal-handler-client.js"() {
      "use strict";

      I(), UM(), uL(), int(), JKi();
    }
  }),
  bZv = W({
    "router-transport.js"() {
      "use strict";

      I(), qeh(), zeh(), Heh();
    }
  }),
  yZv = W({
    "index.js"() {
      "use strict";

      I(), uL(), UM(), ZKi(), LXv(), $Xv(), Heh(), dVt(), cZv(), cfo(), sfo(), dVt(), bZv();
    }
  }),
  fm = W({
    "connect.js"() {
      "use strict";

      I(), yZv(), qeh();
    }
  });
function KCt(e, t, ...n) {
  Jeh && e.debug(t, ...n);
}
function Keh(e, t, n, i) {
  const r = i instanceof Error ? i.name : typeof i,
    s = `${t}:${n}:${e}:${r}`;
  kfo.has(s) || (kfo.add(s), Jm(i, {
    tags: {
      client_error_type: "composer_persist_failure",
      force_upload: "forced"
    },
    extra: {
      composerId: t,
      messageId: n,
      op: e
    }
  }));
}
function _fo(e) {
  const t = k(5260, null),
    n = k(5261, null),
    i = new Mb({
      error: uo.CUSTOM,
      details: {
        title: t,
        detail: n,
        isRetryable: !1,
        shouldShowImmediateError: !0
      }
    });
  return new Wo(`Failed to hydrate conversation checkpoint from ${e}`, ps.DataLoss, void 0, [i]);
}
function SZv(e, t, n, i) {
  try {
    const r = i.startsWith("~") ? iN(i.slice(1)).buffer : Hq(i);
    return ig.fromBinary(r);
  } catch (r) {
    throw e.error("composer", "Error hydrating conversation checkpoint from string", r instanceof Error ? r : new Error(String(r)), {
      composerId: t,
      bubbleId: n,
      checkpointLength: i.length,
      format: i.startsWith("~") ? "base64" : "hex"
    }), _fo("string");
  }
}
async function Yeh(e, t, n, i, r) {
  if (r === void 0) {
    const s = new AN(e, n);
    let o;
    try {
      o = await s.getBubbleCheckpoint(i);
    } catch (a) {
      throw t.error("composer", "Error getting bubble checkpoint pointer from blob store", a instanceof Error ? a : new Error(String(a)), {
        composerId: n,
        bubbleId: i
      }), _fo("blob store pointer");
    }
    if (o) try {
      const a = await s.getBlob(Vh(), o);
      if (a) return ig.fromBinary(a);
    } catch (a) {
      throw t.error("composer", "Error hydrating conversation checkpoint from blob store", a instanceof Error ? a : new Error(String(a)), {
        composerId: n,
        bubbleId: i,
        checkpointBlobId: o
      }), _fo("blob store");
    }
    return new ig();
  }
  return typeof r == "string" ? SZv(t, n, i, r) : r instanceof ig ? r : (t.warn("composer", "Unexpected checkpoint type during hydration", {
    composerId: n,
    bubbleId: i,
    checkpointType: typeof r
  }), new ig());
}
var bfo,
  yfo,
  YCt,
  Xeh,
  Zeh,
  Qeh,
  Sfo,
  Jeh,
  kfo,
  c7e,
  xte,
  qLe,
  rnt = W({
    "composerMessageStorageService.js"() {
      "use strict";

      I(), E1(), Np(), nt(), we(), Fo(), xo(), Mn(), If(), Vn(), fv(), Lk(), ent(), Tp(), O0(), Md(), Nu(), EC(), y8(), em(), fm(), Su(), ut(), Tg(), c0(), bfo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), yfo = e => {
        throw TypeError(e);
      }, YCt = (e, t) => (n, i) => t(n, i, e), Xeh = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && yfo("Object expected");
          var i, r;
          n && (i = t[bfo("asyncDispose")]), i === void 0 && (i = t[bfo("dispose")], n && (r = i)), typeof i != "function" && yfo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, Zeh = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, Qeh = 1, Sfo = 500, Jeh = !1, kfo = new Set(), c7e = vn("composerMessageStorageService"), xte = "bubbleId", qLe = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._storageService = e, this._structuredLogService = t, this._metricsService = n, this._aiServerConfigService = i, this._composerEventService = r, this._composerLogService = s;
        }
        async storeMessage(e, t, n, i) {
          if (!e) throw new Error("[composer] composerId is undefined");
          const r = performance.now(),
            s = Date.now();
          let o = !1;
          try {
            if (PCt(t)) return t.bubbleId;
            const a = t.bubbleId,
              c = Vgo(t, this._composerLogService),
              l = performance.now(),
              u = HKi(c),
              h = performance.now() - l,
              p = performance.now();
            await this._storageService.cursorDiskKVSet(`${xte}:${e}:${a}`, u), o = !0, i?.suppressPersistEvent !== !0 && this._composerEventService.fireDidPersistComposer({
              composerId: e
            });
            const g = performance.now() - p,
              f = performance.now() - r,
              v = {
                "metrics.version": Qeh.toString()
              };
            return this._metricsService.distribution({
              stat: "renderer.composer.message_storage.store_message.total_ms",
              value: f,
              tags: v
            }), this._metricsService.distribution({
              stat: "renderer.composer.message_storage.store_message.stringify_ms",
              value: h,
              tags: v
            }), this._metricsService.distribution({
              stat: "renderer.composer.message_storage.store_message.kv_set_ms",
              value: g,
              tags: v
            }), a;
          } catch (a) {
            throw o || Keh("storeMessage", e, t.bubbleId, a), a;
          } finally {
            const a = performance.now() - r;
            a > Sfo && eYe({
              parentSpanContext: n,
              name: "ComposerMessageStorageService.storeMessage.slow",
              startTimeMs: s,
              endTimeMs: s + a,
              attributes: {
                durationMs: a,
                slowThresholdMs: Sfo
              }
            });
          }
        }
        async updateMessage(e, t, n) {
          if (!t || !e) throw new Error("[composer] messageId or composerId is undefined" + JSON.stringify({
            messageId: t,
            composerId: e
          }));
          KCt(this._composerLogService, "[composer] updating message", `${xte}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const i = await this.retrieveMessage(e, t);
          if (i) {
            n(i);
            try {
              const r = Vgo(i, this._composerLogService);
              await this._storageService.cursorDiskKVSet(`${xte}:${e}:${t}`, HKi(r));
            } catch (r) {
              throw Keh("updateMessage", e, t, r), r;
            }
            this._composerEventService.fireDidPersistComposer({
              composerId: e
            });
          } else this._composerLogService.error("[composer] No message found for id", t);
        }
        async retrieveMessage(e, t) {
          if (!t || !e) throw new Error("[composer] messageId or composerId is undefined" + JSON.stringify({
            messageId: t,
            composerId: e
          }));
          KCt(this._composerLogService, "[composer] retrieving message", `${xte}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${xte}:${e}:${t}`);
          if (!n) return;
          const i = JSON.parse(n),
            r = FKi(i, this._composerLogService);
          return r.conversationState = await Yeh(this._storageService, this._structuredLogService, e, t, i.conversationState), KCt(this._composerLogService, "[composer] retrieved message", {
            message: r
          }), r;
        }
        async retrieveMessagesBatch(e, t, n) {
          var i = [];
          try {
            const o = Xeh(i, zFt({
              parentSpanContext: n,
              name: "ComposerMessageStorageService.retrieveMessagesBatch"
            }));
            return (await this.retrieveMessagesBatchInternal(e, t)).messages;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            Zeh(i, r, s);
          }
        }
        async retrieveMessagesBatchInternal(e, t) {
          const n = new Map();
          let i = !1,
            r = 0,
            s = 0;
          for (; r < t.length;) {
            r > 0 && (await new Promise(u => setTimeout(u, 0)));
            const o = s > 0 ? Math.floor(Cgt / s) : r > 0 ? c3t : 1,
              a = t.slice(r, r + Math.min(c3t, Math.max(1, o)));
            r += a.length;
            const c = a.map(u => `${xte}:${e}:${u}`),
              l = await this._storageService.cursorDiskKVGetBatch(c);
            for (const [u, h] of l) {
              s = Math.max(s, u.length + h.length);
              const p = u.slice(`${xte}:${e}:`.length),
                g = JSON.parse(h),
                f = FKi(g, this._composerLogService),
                v = g.conversationState;
              try {
                f.conversationState = await Yeh(this._storageService, this._structuredLogService, e, p, v);
              } catch (b) {
                i = !0, f.conversationState = new ig(), Jm(b, {
                  tags: {
                    client_error_type: "composer_corruption",
                    force_upload: "forced"
                  },
                  extra: {
                    composerId: e,
                    messageId: p
                  }
                });
              }
              n.set(p, f);
            }
          }
          return {
            messages: n,
            hasCorruptedCheckpoints: i
          };
        }
        async copyMessages(e, t, n, i = {}) {
          if (!e || !t) throw new Error("[composer] srcComposerId or dstComposerId is undefined" + JSON.stringify({
            srcComposerId: e,
            dstComposerId: t
          }));
          const r = i.chunkSize ?? c3t,
            s = [],
            o = [];
          for (let a = 0; a < n.length; a += r) {
            const c = n.slice(a, a + r),
              l = i.transform;
            if (l) {
              const f = await this.retrieveMessagesBatch(e, c);
              for (const v of c) {
                const b = f.get(v);
                if (!b) {
                  o.push(v);
                  continue;
                }
                const y = await l(b);
                await this._storageService.cursorDiskKVSet(`${xte}:${t}:${y.bubbleId}`, HKi(Vgo(y, this._composerLogService))), s.push(y.bubbleId);
              }
              continue;
            }
            const u = c.map(f => `${xte}:${e}:${f}`),
              h = await this._storageService.cursorDiskKVGetBatch(u),
              p = new Map();
            for (const [f, v] of h) {
              const b = f.slice(`${xte}:${e}:`.length);
              p.set(b, v);
            }
            const g = [];
            for (const f of c) {
              const v = p.get(f);
              if (v === void 0) {
                o.push(f);
                continue;
              }
              g.push(this._storageService.cursorDiskKVSet(`${xte}:${t}:${f}`, v)), s.push(f);
            }
            await Promise.all(g);
          }
          return s.length > 0 && this._composerEventService.fireDidPersistComposer({
            composerId: t
          }), {
            copied: s,
            missing: o
          };
        }
        async deleteMessage(e, t, n) {
          if (!t || !e) throw new Error("[composer] messageId or composerId is undefined" + JSON.stringify({
            messageId: t,
            composerId: e
          }));
          KCt(this._composerLogService, "[composer] deleting message", `${xte}:${e.slice(0, 4)}:${t.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${xte}:${e}:${t}`, void 0), n?.suppressPersistEvent !== !0 && this._composerEventService.fireDidPersistComposer({
            composerId: e
          });
        }
        async clearComposerMessages(e) {
          if (!e) throw new Error("[composer] composerId is undefined");
          KCt(this._composerLogService, "[composer] clearing all messages for composer", e), await this._storageService.cursorDiskKVClearPrefix(`${xte}:${e}:`).catch(t => {
            this._composerLogService.error(`[composer] Error clearing messages for composer ${e}:`, t);
          });
        }
        async getInitialMessages(e, t) {
          KCt(this._composerLogService, "[composer] calculating initial messages to load for composer", e);
          const n = [];
          let i = 1,
            r = 0,
            s = !1;
          for (let l = t.length - 1; l >= 0 && i <= XYs; l--) {
            const u = t[l],
              h = u.type === kr.HUMAN;
            if (!(!h && u.type !== kr.AI)) {
              if (!h && s && (i++, i > XYs)) break;
              s = h, (r < KBu || h) && n.push(u.bubbleId), r++;
            }
          }
          n.reverse(), KCt(this._composerLogService, "[composer] loading exactly", n.length, "messages");
          const o = await this.retrieveMessagesBatchInternal(e, n),
            a = o.hasCorruptedCheckpoints,
            c = [];
          for (const l of n) {
            const u = o.messages.get(l);
            u === void 0 || u.errorDetails?.error?.details?.buttons?.some(h => h.action?.case === "reloadWindow") || c.push(u);
          }
          return {
            messages: c,
            hasCorruptedCheckpoints: a
          };
        }
      }, re([Zs("ComposerMessageStorageService.updateMessage")], qLe.prototype, "updateMessage", null), re([Zs("ComposerMessageStorageService.retrieveMessage")], qLe.prototype, "retrieveMessage", null), re([Zs("ComposerMessageStorageService.copyMessages")], qLe.prototype, "copyMessages", null), re([Zs("ComposerMessageStorageService.deleteMessage")], qLe.prototype, "deleteMessage", null), re([Zs("ComposerMessageStorageService.clearComposerMessages")], qLe.prototype, "clearComposerMessages", null), re([Zs("ComposerMessageStorageService.getInitialMessages")], qLe.prototype, "getInitialMessages", null), qLe = re([YCt(0, _n), YCt(1, Yh), YCt(2, yp), YCt(3, KS), YCt(4, Qy), YCt(5, gb)], qLe), un(c7e, qLe, 1);
    }
  });
function snt(e, t, ...n) {
  eth && e.debug(t, ...n);
}
var eth,
  ont,
  Ooe,
  xTe,
  XCt = W({
    "composerCodeBlockDiffStorageService.js"() {
      "use strict";

      I(), nt(), we(), xo(), Mn(), Vn(), eo(), fv(), c0(), eth = !1, ont = vn("composerCodeBlockDiffStorageService"), Ooe = "codeBlockDiff", xTe = class extends Ee {
        constructor(e, t) {
          super(), this._storageService = e, this._composerLogService = t;
        }
        async storeDiff(e, t) {
          if (!e) throw new Error("[composer] composerId is undefined");
          const n = zn();
          return snt(this._composerLogService, "[composer] storing diff", `${Ooe}:${e.slice(0, 4)}:${n.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${Ooe}:${e}:${n}`, JSON.stringify(t)), n;
        }
        async updateDiff(e, t, n) {
          if (!t || !e) throw new Error("[composer] diffId or composerId is undefined" + JSON.stringify({
            diffId: t,
            composerId: e
          }));
          snt(this._composerLogService, "[composer] updating diff", `${Ooe}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const i = await this.retrieveDiff(e, t);
          i ? (n(i), await this._storageService.cursorDiskKVSet(`${Ooe}:${e}:${t}`, JSON.stringify(i))) : this._composerLogService.error("[composer] No diff found for id", t);
        }
        async retrieveDiff(e, t) {
          if (!t || !e) throw new Error("[composer] diffId or composerId is undefined" + JSON.stringify({
            diffId: t,
            composerId: e
          }));
          snt(this._composerLogService, "[composer] retrieving diff", `${Ooe}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${Ooe}:${e}:${t}`);
          if (!n) return;
          const i = JSON.parse(n);
          return snt(this._composerLogService, "[composer] retrieved diff", {
            diff: i
          }), i;
        }
        async retrieveDiffBatch(e, t) {
          if (!e) throw new Error("[composer] composerId is undefined");
          if (t.length === 0) return new Map();
          snt(this._composerLogService, "[composer] retrieving batch of", t.length, "diffs for composer", e.slice(0, 4));
          const n = new Map();
          for (let i = 0; i < t.length; i += c3t) {
            const s = t.slice(i, i + c3t).map(a => `${Ooe}:${e}:${a}`),
              o = await this._storageService.cursorDiskKVGetBatch(s);
            for (const [a, c] of o) {
              const l = a.split(":").pop();
              try {
                const u = JSON.parse(c);
                n.set(l, u), snt(this._composerLogService, "[composer] retrieved diff from batch", `${Ooe}:${e.slice(0, 4)}:${l.slice(0, 4)}`);
              } catch (u) {
                this._composerLogService.error("[composer] Failed to parse diff", l, u);
              }
            }
          }
          return n;
        }
        async deleteDiff(e, t) {
          if (!t || !e) throw new Error("[composer] diffId or composerId is undefined" + JSON.stringify({
            diffId: t,
            composerId: e
          }));
          snt(this._composerLogService, "[composer] deleting diff", `${Ooe}:${e.slice(0, 4)}:${t.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${Ooe}:${e}:${t}`, void 0);
        }
        async copyComposerDiffs(e) {
          const {
            srcComposerId: t,
            destComposerId: n
          } = e;
          if (!t || !n) throw new Error("[composer] srcComposerId or destComposerId is undefined");
          if (t === n) return;
          const i = `${Ooe}:${t}:`,
            r = await this._storageService.cursorDiskKVGetPrefix(i);
          await Promise.all(r.map(([s, o]) => this._storageService.cursorDiskKVSet(`${Ooe}:${n}:${s.slice(i.length)}`, o)));
        }
        async clearComposerDiffs(e) {
          if (!e) throw new Error("[composer] composerId is undefined");
          return snt(this._composerLogService, "[composer] clearing all diffs for composer", e), this._storageService.cursorDiskKVClearPrefix(`${Ooe}:${e}:`).catch(t => {
            this._composerLogService.error(`[composer] Error clearing diffs for composer ${e}:`, t);
          });
        }
      }, re([Zs("ComposerCodeBlockDiffStorageService.storeDiff")], xTe.prototype, "storeDiff", null), re([Zs("ComposerCodeBlockDiffStorageService.updateDiff")], xTe.prototype, "updateDiff", null), re([Zs("ComposerCodeBlockDiffStorageService.retrieveDiff")], xTe.prototype, "retrieveDiff", null), re([Zs("ComposerCodeBlockDiffStorageService.retrieveDiffBatch")], xTe.prototype, "retrieveDiffBatch", null), re([Zs("ComposerCodeBlockDiffStorageService.deleteDiff")], xTe.prototype, "deleteDiff", null), re([Zs("ComposerCodeBlockDiffStorageService.copyComposerDiffs")], xTe.prototype, "copyComposerDiffs", null), re([Zs("ComposerCodeBlockDiffStorageService.clearComposerDiffs")], xTe.prototype, "clearComposerDiffs", null), xTe = re([C(0, _n), C(1, gb)], xTe), un(ont, xTe, 1);
    }
  }),
  rYi = {};
rc(rYi, {
  IModelConfigService: () => Jy
});
var Jy,
  Vw = W({
    "modelConfigServiceTypes.js"() {
      "use strict";

      I(), nt(), Jy = vn("modelConfigService");
    }
  });
function kZv(e, t) {
  switch (t) {
    case bl.NO_STORAGE:
    case bl.NO_TRAINING:
      return !0;
  }
  return e;
}
function wZv(e) {
  return e.mirrored === e.durable ? e.mirrored : e.durable;
}
var Xs,
  wfo,
  t3n,
  sYi,
  Cfo,
  oYi,
  n3n,
  aYi,
  cYi,
  lYi,
  Tfo,
  Efo,
  uYi,
  dYi,
  hYi,
  Ifo,
  xfo,
  Afo,
  i3n,
  Vq,
  tth,
  wo = W({
    "authenticationService.js"() {
      "use strict";

      I(), nt(), $I(), Xs = Zu("authenticationService"), wfo = "cursorAuth/stripeCustomerId", t3n = "cursorAuth/stripeMembershipType", sYi = "cursorAuth/stripeMembershipAuthId", Cfo = "cursorAuth/hasInvalidatedMembershipForUnifiedSemanticsV2", oYi = "cursorAuth/stripeSubscriptionStatus", n3n = "cursorAuth/cachedEmail", aYi = "cursorAuth/cachedSignUpType", cYi = "cursorAuth/cachedScopedProfile", lYi = "cursorAuth/cachedTeam", Tfo = "cursorai/donotchange/privacyMode", Efo = "cursorai/donotchange/newPrivacyMode2", uYi = "cursorai/donotchange/newPrivacyModeHoursRemainingInGracePeriod", dYi = "cursorai/donotchange/partnerDataShare", hYi = "cursorai/donotchange/hasReconciledNewPrivacyModeWithServerOnUpgrade", Ifo = ["claude-3-opus-20240229", "claude-3-sonnet-20240229", "claude-3-haiku-20240307"], xfo = ["gemini-1.5-flash", "gemini-1.5-flash-8b"], Afo = ["us.anthropic.claude-sonnet-4-20250514-v1:0", "us.anthropic.claude-sonnet-4-5-20250929-v1:0", "us.anthropic.claude-sonnet-4-6", "us.anthropic.claude-opus-5", "us.anthropic.claude-sonnet-5", "us.anthropic.claude-fable-5", "us.anthropic.claude-3-5-haiku-20241022-v1:0", "us.anthropic.claude-haiku-4-5-20251001-v1:0", "us.anthropic.claude-opus-4-20250514-v1:0", "us.anthropic.claude-opus-4-1-20250805-v1:0", "us.anthropic.claude-opus-4-5-20251101-v1:0", "us.anthropic.claude-opus-4-6-v1", "us.anthropic.claude-opus-4-7", "us.anthropic.claude-opus-4-8", "us.anthropic.claude-opus-5-5", "us.anthropic.claude-sonnet-5-5"], i3n = {
        [bl.NO_STORAGE]: 1,
        [bl.NO_TRAINING]: 2,
        [bl.USAGE_DATA_TRAINING_ALLOWED]: 3,
        [bl.USAGE_CODEBASE_TRAINING_ALLOWED]: 4
      }, Vq = (e => (e.UNKNOWN = "unknown", e.AUTH_0 = "Auth_0", e.GOOGLE = "Google", e.GITHUB = "Github", e.WORKOS = "WorkOS", e.GROK = "Grok", e.X = "X", e))(Vq || {}), tth = !1;
    }
  });
async function CZv(e, t) {
  let n;
  try {
    return await Promise.race([e.then(() => !1), new Promise(i => {
      n = setTimeout(() => i(!0), t);
    })]);
  } finally {
    n !== void 0 && clearTimeout(n);
  }
}
async function* TZv(e, t) {
  const n = e[Symbol.asyncIterator]();
  let i, r, s;
  const o = () => {
    if (r = void 0, s === void 0 || i === void 0) return;
    const a = i - Date.now();
    if (a > 0) {
      r = setTimeout(o, a);
      return;
    }
    const c = s;
    s = void 0;
    try {
      t.onTimeout();
    } finally {
      c(t.timeoutError);
    }
  };
  try {
    for (;;) {
      i = Date.now() + t.timeoutMs, r ??= setTimeout(o, Math.max(0, t.timeoutMs));
      const a = new Promise((l, u) => {
          s = u;
        }),
        c = await Promise.race([n.next(), a]);
      if (i = void 0, s = void 0, c.done) return;
      yield c.value;
    }
  } finally {
    i = void 0, s = void 0, r !== void 0 && clearTimeout(r), await n.return?.();
  }
}
function Rfo(e) {
  const t = e.generation;
  return {
    isCurrent: () => e.generation === t,
    throwIfStale: () => {
      if (e.generation !== t) throw new Ml();
    }
  };
}
function Mfo(e) {
  return e instanceof Pfo || e instanceof Error && e.name === "RequestDeadlineError";
}
function Dhe(e, t) {
  const {
      timeoutMs: n,
      signal: i
    } = t,
    r = new AbortController(),
    s = i === void 0 ? r.signal : AbortSignal.any([i, r.signal]);
  return new Promise((o, a) => {
    if (i?.aborted) {
      a(i.reason);
      return;
    }
    let c, l;
    const u = () => {
      c !== void 0 && (clearTimeout(c), c = void 0), l !== void 0 && (i?.removeEventListener("abort", l), l = void 0);
    };
    l = () => {
      u(), a(i.reason);
    }, c = setTimeout(() => {
      c = void 0, u();
      const p = new Pfo(n, t.onTimeoutMessage);
      r.abort(p), a(p);
    }, n), i?.addEventListener("abort", l);
    let h;
    try {
      h = e(s);
    } catch (p) {
      h = Promise.reject(p);
    }
    h.then(o, a).finally(u);
  });
}