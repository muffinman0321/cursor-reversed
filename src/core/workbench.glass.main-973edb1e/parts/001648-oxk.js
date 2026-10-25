function oxk(t, e, n) {
  const i = {};
  e !== void 0 && (i.error = rxk(e, n), t = WXm(t, e.metadata));
  let r = !1;
  const s = {};
  return t.forEach((o, a) => {
    r = !0, s[a] = [o];
  }), r && (i.metadata = s), i;
}
function axk(t) {
  const e = new TextEncoder();
  return {
    serialize(n) {
      try {
        const i = oxk(n.metadata, n.error, t),
          r = JSON.stringify(i);
        return e.encode(r);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Ts(`failed to serialize EndStreamResponse: ${r}`, tr.Internal);
      }
    },
    parse(n) {
      try {
        return sxk(n);
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        throw new Ts(`failed to parse EndStreamResponse: ${r}`, tr.InvalidArgument);
      }
    }
  };
}
var mQm,
  fQm = L({
    "end-stream.js"() {
      "use strict";

      E(), hJa(), Fns(), Z6(), lL(), mQm = 2;
    }
  }),
  MTi,
  pJa,
  Pzt,
  mJa,
  fJa,
  gQm,
  vQm,
  gJa,
  _Qm,
  Mzt = L({
    "headers.js"() {
      "use strict";

      E(), MTi = "Content-Type", pJa = "Content-Length", Pzt = "Content-Encoding", mJa = "Connect-Content-Encoding", fJa = "Accept-Encoding", gQm = "Connect-Accept-Encoding", vQm = "Connect-Timeout-Ms", gJa = "Connect-Protocol-Version", _Qm = "User-Agent";
    }
  });
function lxk(t) {
  switch (t) {
    case 400:
      return tr.Internal;
    case 401:
      return tr.Unauthenticated;
    case 403:
      return tr.PermissionDenied;
    case 404:
      return tr.Unimplemented;
    case 429:
      return tr.Unavailable;
    case 502:
      return tr.Unavailable;
    case 503:
      return tr.Unavailable;
    case 504:
      return tr.Unavailable;
    default:
      return tr.Unknown;
  }
}
var bQm = L({
    "http-status.js"() {
      "use strict";

      E(), lL();
    }
  }),
  cxk = L({
    "parse-timeout.js"() {
      "use strict";

      E(), lL(), Z6();
    }
  }),
  yQm = L({
    "query-params.js"() {
      "use strict";

      E();
    }
  });
function uxk(t) {
  const e = new Headers(),
    n = new Headers();
  return t.forEach((i, r) => {
    r.toLowerCase().startsWith("trailer-") ? n.append(r.substring(8), i) : e.append(r, i);
  }), [e, n];
}
var SQm = L({
    "trailer-mux.js"() {
      "use strict";

      E();
    }
  }),
  vJa,
  _Ja = L({
    "version.js"() {
      "use strict";

      E(), Mzt(), yQm(), Z6(), lL(), vJa = "1";
    }
  }),
  dxk = L({
    "handler-factory.js"() {
      "use strict";

      E(), hr(), lL(), Z6(), hxn(), dJa(), fQm(), hJa(), Mzt(), bQm(), cxk(), yQm(), SQm(), _Ja(), TTi(), ATi(), PTi(), RTi(), gTt(), ITi(), xTi(), Hns();
    }
  }),
  kQm = L({
    "router.js"() {
      "use strict";

      E(), Z6(), lL(), hxn(), JIk(), txk(), dxk(), PTi();
    }
  }),
  hxk = L({
    "cors.js"() {
      "use strict";

      E(), Mzt(), jns(), QXm();
    }
  });
function pxk(t, e, n, i, r) {
  const s = new Headers(i ?? {});
  return n !== void 0 && s.set(vQm, `${n}`), s.set(MTi, t == Se.Unary ? e ? cQm : uQm : e ? dQm : hQm), s.set(gJa, vJa), r && s.set(_Qm, "CONNECT_ES_USER_AGENT"), s;
}
function wQm(t, e, n, i, r, s, o) {
  const a = pxk(t, e, n, i, o);
  if (s != null) {
    const l = t == Se.Unary ? Pzt : mJa;
    a.set(l, s.name);
  }
  if (r.length > 0) {
    const l = t == Se.Unary ? fJa : gQm;
    a.set(l, r.map(c => c.name).join(","));
  }
  return a;
}
var mxk = L({
  "request-header.js"() {
    "use strict";

    E(), hr(), Mzt(), _Ja(), dJa();
  }
});
function fxk(t, e, n, i) {
  const r = i.get(MTi),
    s = nxk(r);
  if (n !== 200) {
    const a = new Ts(`HTTP ${n}`, lxk(n), i);
    if (t == Se.Unary && s && !s.binary) return {
      isUnaryError: !0,
      unaryError: a
    };
    throw a;
  }
  const o = {
    binary: e,
    stream: t !== Se.Unary
  };
  if (s?.binary !== o.binary || s.stream !== o.stream) throw new Ts(`unsupported content type ${r}`, s === void 0 ? tr.Unknown : tr.Internal, i);
  return {
    isUnaryError: !1
  };
}
function CQm(t, e, n, i, r) {
  let s;
  const o = r.get(t == Se.Unary ? Pzt : mJa);
  if (o != null && o.toLowerCase() !== "identity" && (s = e.find(a => a.name === o), !s)) throw new Ts(`unsupported response encoding "${o}"`, tr.Internal, r);
  return {
    compression: s,
    ...fxk(t, n, i, r)
  };
}
var gxk = L({
  "validate-response.js"() {
    "use strict";

    E(), hr(), lL(), bQm(), Z6(), dJa(), Mzt();
  }
});
function vxk(t, e) {
  return e ? jbt.enc(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : encodeURIComponent(new TextDecoder().decode(t));
}
function _xk(t, e, n) {
  let i = `?connect=v${vJa}`;
  const r = t.header.get(MTi);
  r?.indexOf(bJa) === 0 && (i += "&encoding=" + encodeURIComponent(r.slice(bJa.length)));
  const s = t.header.get(Pzt);
  s !== null && s !== "identity" && (i += "&compression=" + encodeURIComponent(s), n = !0), n && (i += "&base64=1"), i += "&message=" + vxk(e, n);
  const o = t.url + i,
    a = new Headers(t.header);
  return [gJa, MTi, pJa, Pzt, fJa].forEach(l => a.delete(l)), {
    ...t,
    init: {
      ...t.init,
      method: "GET"
    },
    url: o,
    header: a
  };
}
var bJa,
  bxk = L({
    "get-request.js"() {
      "use strict";

      E(), hr(), Mzt(), _Ja(), bJa = "application/";
    }
  });
function yxk(t) {
  const e = iQm(t.next, t.interceptors),
    [n, i, r] = TQm(t),
    s = {
      ...t.req,
      message: tQm(t.req.method.I, t.req.message),
      signal: n
    };
  return e(s).then(o => (r(), o), i);
}
function Sxk(t) {
  const e = iQm(t.next, t.interceptors),
    [n, i, r] = TQm(t),
    s = {
      ...t.req,
      message: QIk(t.req.method.I, t.req.message),
      signal: n
    };
  let o = !1;
  return n.addEventListener("abort", function () {
    const a = t.req.message[Symbol.asyncIterator]();
    o || a.throw?.(this.reason).catch(() => {}), a.return?.().catch(() => {});
  }), e(s).then(a => ({
    ...a,
    message: {
      [Symbol.asyncIterator]() {
        const l = a.message[Symbol.asyncIterator]();
        return {
          next() {
            return l.next().then(c => (c.done == !0 && (o = !0, r()), c), i);
          }
        };
      }
    }
  }), i);
}
function TQm(t) {
  const {
      signal: e,
      cleanup: n
    } = zIk(t.timeoutMs),
    i = qIk(t.signal, e);
  return [i.signal, function (s) {
    const o = Ts.from(e.aborted ? XXm(e) : s);
    return i.abort(o), n(), Promise.reject(o);
  }, function () {
    n(), i.abort();
  }];
}
var EQm = L({
  "run-call.js"() {
    "use strict";

    E(), rQm(), Z6(), Uns(), nQm();
  }
});
function kxk(t) {
  return {
    async unary(e, n, i, r, s, o, a) {
      const l = sQm(n, t.binaryOptions, t.jsonOptions, t);
      return r = r === void 0 ? t.defaultTimeoutMs : r <= 0 ? void 0 : r, await yxk({
        interceptors: t.interceptors,
        signal: i,
        timeoutMs: r,
        req: {
          stream: !1,
          service: e,
          method: n,
          url: eQm(t.baseUrl, e, n),
          init: {},
          header: wQm(n.kind, t.useBinaryFormat, r, s, t.acceptCompression, t.sendCompression, !0),
          contextValues: a ?? cJa(),
          message: o
        },
        next: async c => {
          let u = l.getI(t.useBinaryFormat).serialize(c.message);
          t.sendCompression && u.byteLength > t.compressMinBytes ? (u = await t.sendCompression.compress(u), c.header.set(Pzt, t.sendCompression.name)) : c.header.delete(Pzt);
          const d = t.useHttpGet === !0 && n.idempotency === o9o.NoSideEffects;
          let h;
          d ? c = _xk(c, u, t.useBinaryFormat) : h = VXm([u]);
          const p = await t.httpClient({
              url: c.url,
              method: c.init.method ?? "POST",
              header: c.header,
              signal: c.signal,
              body: h
            }),
            {
              compression: f,
              isUnaryError: g,
              unaryError: _
            } = CQm(n.kind, t.acceptCompression, t.useBinaryFormat, p.status, p.header),
            [b, y] = uxk(p.header);
          let S = await IIk(p.body, AIk(t.readMaxBytes, p.header.get(pJa)), {
            propagateDownStreamError: !1
          });
          if (f && (S = await f.decompress(S, t.readMaxBytes)), g) throw ixk(S, WXm(b, y), _);
          return {
            stream: !1,
            service: e,
            method: n,
            header: b,
            message: l.getO(t.useBinaryFormat).parse(S),
            trailer: y
          };
        }
      });
    },
    async stream(e, n, i, r, s, o, a) {
      const l = sQm(n, t.binaryOptions, t.jsonOptions, t),
        c = axk(t.jsonOptions);
      return r = r === void 0 ? t.defaultTimeoutMs : r <= 0 ? void 0 : r, Sxk({
        interceptors: t.interceptors,
        signal: i,
        timeoutMs: r,
        req: {
          stream: !0,
          service: e,
          method: n,
          url: eQm(t.baseUrl, e, n),
          init: {
            method: "POST",
            redirect: "error",
            mode: "cors"
          },
          header: wQm(n.kind, t.useBinaryFormat, r, s, t.acceptCompression, t.sendCompression, !0),
          contextValues: a ?? cJa(),
          message: o
        },
        next: async u => {
          const d = await t.httpClient({
              url: u.url,
              method: "POST",
              header: u.header,
              signal: u.signal,
              body: aJa(u.message, PIk(l.getI(t.useBinaryFormat)), DIk(t.sendCompression, t.compressMinBytes), LIk(), {
                propagateDownStreamError: !0
              })
            }),
            {
              compression: h
            } = CQm(n.kind, t.acceptCompression, t.useBinaryFormat, d.status, d.header),
            p = {
              ...u,
              header: d.header,
              trailer: new Headers(),
              message: aJa(d.body, OIk(t.readMaxBytes), NIk(h ?? null, t.readMaxBytes), MIk(l.getO(t.useBinaryFormat), mQm, c), async function* (f) {
                let g = !1;
                for await (const _ of f) {
                  if (_.end) {
                    if (g) throw new Ts("protocol error: received extra EndStreamResponse", tr.InvalidArgument);
                    if (g = !0, _.value.error) {
                      const b = _.value.error;
                      throw d.header.forEach((y, S) => {
                        b.metadata.append(S, y);
                      }), b;
                    }
                    _.value.metadata.forEach((b, y) => p.trailer.set(y, b));
                    continue;
                  }
                  if (g) throw new Ts("protocol error: received extra message after EndStreamResponse", tr.InvalidArgument);
                  yield _.value;
                }
                if (!g) throw new Ts("protocol error: missing EndStreamResponse", tr.InvalidArgument);
              }, {
                propagateDownStreamError: !0
              })
            };
          return p;
        }
      });
    }
  };
}
var IQm = L({
    "transport.js"() {
      "use strict";

      E(), hr(), mxk(), Mzt(), gxk(), SQm(), hJa(), fQm(), bxk(), lL(), Z6(), Fns(), gTt(), xTi(), EQm(), ATi(), uJa();
    }
  }),
  xQm = L({
    "universal-handler-client.js"() {
      "use strict";

      E(), lL(), Z6(), gTt(), Uns();
    }
  }),
  wxk = L({
    "router-transport.js"() {
      "use strict";

      E(), IQm(), xQm(), kQm();
    }
  }),
  Cxk = L({
    "index.js"() {
      "use strict";

      E(), Z6(), lL(), Fns(), UIk(), GIk(), kQm(), hxn(), hxk(), uJa(), oJa(), hxn(), wxk();
    }
  }),
  Gd = L({
    "connect.js"() {
      "use strict";

      E(), Cxk(), IQm();
    }
  });
function Dzt(t, e, ...n) {
  NQm && t.debug(e, ...n);
}
function AQm(t, e, n, i) {
  const r = i instanceof Error ? i.name : typeof i,
    s = `${e}:${n}:${t}:${r}`;
  CJa.has(s) || (CJa.add(s), mv(i, {
    tags: {
      client_error_type: "composer_persist_failure",
      force_upload: "forced"
    },
    extra: {
      composerId: e,
      messageId: n,
      op: t
    }
  }));
}
function yJa(t) {
  const e = D(5260, null),
    n = D(5261, null),
    i = new Mb({
      error: ko.CUSTOM,
      details: {
        title: e,
        detail: n,
        isRetryable: !1,
        shouldShowImmediateError: !0
      }
    });
  return new Ts(`Failed to hydrate conversation checkpoint from ${t}`, tr.DataLoss, void 0, [i]);
}
function Txk(t, e, n, i) {
  try {
    const r = i.startsWith("~") ? P3(i.slice(1)).buffer : oie(i);
    return mg.fromBinary(r);
  } catch (r) {
    throw t.error("composer", "Error hydrating conversation checkpoint from string", r instanceof Error ? r : new Error(String(r)), {
      composerId: e,
      bubbleId: n,
      checkpointLength: i.length,
      format: i.startsWith("~") ? "base64" : "hex"
    }), yJa("string");
  }
}
async function RQm(t, e, n, i, r) {
  if (r === void 0) {
    const s = new UD(t, n);
    let o;
    try {
      o = await s.getBubbleCheckpoint(i);
    } catch (a) {
      throw e.error("composer", "Error getting bubble checkpoint pointer from blob store", a instanceof Error ? a : new Error(String(a)), {
        composerId: n,
        bubbleId: i
      }), yJa("blob store pointer");
    }
    if (o) try {
      const a = await s.getBlob(Yp(), o);
      if (a) return mg.fromBinary(a);
    } catch (a) {
      throw e.error("composer", "Error hydrating conversation checkpoint from blob store", a instanceof Error ? a : new Error(String(a)), {
        composerId: n,
        bubbleId: i,
        checkpointBlobId: o
      }), yJa("blob store");
    }
    return new mg();
  }
  return typeof r == "string" ? Txk(e, n, i, r) : r instanceof mg ? r : (e.warn("composer", "Unexpected checkpoint type during hydration", {
    composerId: n,
    bubbleId: i,
    checkpointType: typeof r
  }), new mg());
}
var SJa,
  kJa,
  Nzt,
  PQm,
  MQm,
  DQm,
  wJa,
  NQm,
  CJa,
  lat,
  wpe,
  Uqe,
  vTt = L({
    "composerMessageStorageService.js"() {
      "use strict";

      E(), TE(), Ef(), kt(), Ve(), za(), ba(), Un(), Vg(), er(), g_(), Zw(), mTt(), rp(), Lk(), Su(), ju(), iS(), cG(), jm(), Gd(), qu(), Lt(), Bg(), cI(), SJa = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), kJa = t => {
        throw TypeError(t);
      }, Nzt = (t, e) => (n, i) => e(n, i, t), PQm = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && kJa("Object expected");
          var i, r;
          n && (i = e[SJa("asyncDispose")]), i === void 0 && (i = e[SJa("dispose")], n && (r = i)), typeof i != "function" && kJa("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, MQm = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, DQm = 1, wJa = 500, NQm = !1, CJa = new Set(), lat = Qn("composerMessageStorageService"), wpe = "bubbleId", Uqe = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._storageService = t, this._structuredLogService = e, this._metricsService = n, this._aiServerConfigService = i, this._composerEventService = r, this._composerLogService = s;
        }
        async storeMessage(t, e, n, i) {
          if (!t) throw new Error("[composer] composerId is undefined");
          const r = performance.now(),
            s = Date.now();
          let o = !1;
          try {
            if (gzt(e)) return e.bubbleId;
            const a = e.bubbleId,
              l = XZa(e, this._composerLogService),
              c = performance.now(),
              u = Tns(l),
              d = performance.now() - c,
              h = performance.now();
            await this._storageService.cursorDiskKVSet(`${wpe}:${t}:${a}`, u), o = !0, i?.suppressPersistEvent !== !0 && this._composerEventService.fireDidPersistComposer({
              composerId: t
            });
            const p = performance.now() - h,
              f = performance.now() - r,
              g = {
                "metrics.version": DQm.toString()
              };
            return this._metricsService.distribution({
              stat: "renderer.composer.message_storage.store_message.total_ms",
              value: f,
              tags: g
            }), this._metricsService.distribution({
              stat: "renderer.composer.message_storage.store_message.stringify_ms",
              value: d,
              tags: g
            }), this._metricsService.distribution({
              stat: "renderer.composer.message_storage.store_message.kv_set_ms",
              value: p,
              tags: g
            }), a;
          } catch (a) {
            throw o || AQm("storeMessage", t, e.bubbleId, a), a;
          } finally {
            const a = performance.now() - r;
            a > wJa && gAe({
              parentSpanContext: n,
              name: "ComposerMessageStorageService.storeMessage.slow",
              startTimeMs: s,
              endTimeMs: s + a,
              attributes: {
                durationMs: a,
                slowThresholdMs: wJa
              }
            });
          }
        }
        async updateMessage(t, e, n) {
          if (!e || !t) throw new Error("[composer] messageId or composerId is undefined" + JSON.stringify({
            messageId: e,
            composerId: t
          }));
          Dzt(this._composerLogService, "[composer] updating message", `${wpe}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const i = await this.retrieveMessage(t, e);
          if (i) {
            n(i);
            try {
              const r = XZa(i, this._composerLogService);
              await this._storageService.cursorDiskKVSet(`${wpe}:${t}:${e}`, Tns(r));
            } catch (r) {
              throw AQm("updateMessage", t, e, r), r;
            }
            this._composerEventService.fireDidPersistComposer({
              composerId: t
            });
          } else this._composerLogService.error("[composer] No message found for id", e);
        }
        async retrieveMessage(t, e) {
          if (!e || !t) throw new Error("[composer] messageId or composerId is undefined" + JSON.stringify({
            messageId: e,
            composerId: t
          }));
          Dzt(this._composerLogService, "[composer] retrieving message", `${wpe}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${wpe}:${t}:${e}`);
          if (!n) return;
          const i = JSON.parse(n),
            r = Sns(i, this._composerLogService);
          return r.conversationState = await RQm(this._storageService, this._structuredLogService, t, e, i.conversationState), Dzt(this._composerLogService, "[composer] retrieved message", {
            message: r
          }), r;
        }
        async retrieveMessagesBatch(t, e, n) {
          var i = [];
          try {
            const o = PQm(i, s9t({
              parentSpanContext: n,
              name: "ComposerMessageStorageService.retrieveMessagesBatch"
            }));
            return (await this.retrieveMessagesBatchInternal(t, e)).messages;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            MQm(i, r, s);
          }
        }
        async retrieveMessagesBatchInternal(t, e) {
          const n = new Map();
          let i = !1,
            r = 0,
            s = 0;
          for (; r < e.length;) {
            r > 0 && (await new Promise(u => setTimeout(u, 0)));
            const o = s > 0 ? Math.floor(eBt / s) : r > 0 ? Afn : 1,
              a = e.slice(r, r + Math.min(Afn, Math.max(1, o)));
            r += a.length;
            const l = a.map(u => `${wpe}:${t}:${u}`),
              c = await this._storageService.cursorDiskKVGetBatch(l);
            for (const [u, d] of c) {
              s = Math.max(s, u.length + d.length);
              const h = u.slice(`${wpe}:${t}:`.length),
                p = JSON.parse(d),
                f = Sns(p, this._composerLogService),
                g = p.conversationState;
              try {
                f.conversationState = await RQm(this._storageService, this._structuredLogService, t, h, g);
              } catch (_) {
                i = !0, f.conversationState = new mg(), mv(_, {
                  tags: {
                    client_error_type: "composer_corruption",
                    force_upload: "forced"
                  },
                  extra: {
                    composerId: t,
                    messageId: h
                  }
                });
              }
              n.set(h, f);
            }
          }
          return {
            messages: n,
            hasCorruptedCheckpoints: i
          };
        }
        async copyMessages(t, e, n, i = {}) {
          if (!t || !e) throw new Error("[composer] srcComposerId or dstComposerId is undefined" + JSON.stringify({
            srcComposerId: t,
            dstComposerId: e
          }));
          const r = i.chunkSize ?? Afn,
            s = [],
            o = [];
          for (let a = 0; a < n.length; a += r) {
            const l = n.slice(a, a + r),
              c = i.transform;
            if (c) {
              const f = await this.retrieveMessagesBatch(t, l);
              for (const g of l) {
                const _ = f.get(g);
                if (!_) {
                  o.push(g);
                  continue;
                }
                const b = await c(_);
                await this._storageService.cursorDiskKVSet(`${wpe}:${e}:${b.bubbleId}`, Tns(XZa(b, this._composerLogService))), s.push(b.bubbleId);
              }
              continue;
            }
            const u = l.map(f => `${wpe}:${t}:${f}`),
              d = await this._storageService.cursorDiskKVGetBatch(u),
              h = new Map();
            for (const [f, g] of d) {
              const _ = f.slice(`${wpe}:${t}:`.length);
              h.set(_, g);
            }
            const p = [];
            for (const f of l) {
              const g = h.get(f);
              if (g === void 0) {
                o.push(f);
                continue;
              }
              p.push(this._storageService.cursorDiskKVSet(`${wpe}:${e}:${f}`, g)), s.push(f);
            }
            await Promise.all(p);
          }
          return s.length > 0 && this._composerEventService.fireDidPersistComposer({
            composerId: e
          }), {
            copied: s,
            missing: o
          };
        }
        async deleteMessage(t, e, n) {
          if (!e || !t) throw new Error("[composer] messageId or composerId is undefined" + JSON.stringify({
            messageId: e,
            composerId: t
          }));
          Dzt(this._composerLogService, "[composer] deleting message", `${wpe}:${t.slice(0, 4)}:${e.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${wpe}:${t}:${e}`, void 0), n?.suppressPersistEvent !== !0 && this._composerEventService.fireDidPersistComposer({
            composerId: t
          });
        }
        async clearComposerMessages(t) {
          if (!t) throw new Error("[composer] composerId is undefined");
          Dzt(this._composerLogService, "[composer] clearing all messages for composer", t), await this._storageService.cursorDiskKVClearPrefix(`${wpe}:${t}:`).catch(e => {
            this._composerLogService.error(`[composer] Error clearing messages for composer ${t}:`, e);
          });
        }
        async getInitialMessages(t, e) {
          Dzt(this._composerLogService, "[composer] calculating initial messages to load for composer", t);
          const n = [];
          let i = 1,
            r = 0,
            s = !1;
          for (let c = e.length - 1; c >= 0 && i <= T8a; c--) {
            const u = e[c],
              d = u.type === qr.HUMAN;
            if (!(!d && u.type !== qr.AI)) {
              if (!d && s && (i++, i > T8a)) break;
              s = d, (r < EQp || d) && n.push(u.bubbleId), r++;
            }
          }
          n.reverse(), Dzt(this._composerLogService, "[composer] loading exactly", n.length, "messages");
          const o = await this.retrieveMessagesBatchInternal(t, n),
            a = o.hasCorruptedCheckpoints,
            l = [];
          for (const c of n) {
            const u = o.messages.get(c);
            u === void 0 || u.errorDetails?.error?.details?.buttons?.some(d => d.action?.case === "reloadWindow") || l.push(u);
          }
          return {
            messages: l,
            hasCorruptedCheckpoints: a
          };
        }
      }, Ae([la("ComposerMessageStorageService.updateMessage")], Uqe.prototype, "updateMessage", null), Ae([la("ComposerMessageStorageService.retrieveMessage")], Uqe.prototype, "retrieveMessage", null), Ae([la("ComposerMessageStorageService.copyMessages")], Uqe.prototype, "copyMessages", null), Ae([la("ComposerMessageStorageService.deleteMessage")], Uqe.prototype, "deleteMessage", null), Ae([la("ComposerMessageStorageService.clearComposerMessages")], Uqe.prototype, "clearComposerMessages", null), Ae([la("ComposerMessageStorageService.getInitialMessages")], Uqe.prototype, "getInitialMessages", null), Uqe = Ae([Nzt(0, yi), Nzt(1, qh), Nzt(2, Mh), Nzt(3, Fy), Nzt(4, Xb), Nzt(5, ES)], Uqe), Cn(lat, Uqe, 1);
    }
  });
function _Tt(t, e, ...n) {
  LQm && t.debug(e, ...n);
}
var LQm,
  bTt,
  vbe,
  qFe,
  Lzt = L({
    "composerCodeBlockDiffStorageService.js"() {
      "use strict";

      E(), kt(), Ve(), ba(), Un(), er(), ta(), g_(), cI(), LQm = !1, bTt = Qn("composerCodeBlockDiffStorageService"), vbe = "codeBlockDiff", qFe = class extends at {
        constructor(t, e) {
          super(), this._storageService = t, this._composerLogService = e;
        }
        async storeDiff(t, e) {
          if (!t) throw new Error("[composer] composerId is undefined");
          const n = xi();
          return _Tt(this._composerLogService, "[composer] storing diff", `${vbe}:${t.slice(0, 4)}:${n.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${vbe}:${t}:${n}`, JSON.stringify(e)), n;
        }
        async updateDiff(t, e, n) {
          if (!e || !t) throw new Error("[composer] diffId or composerId is undefined" + JSON.stringify({
            diffId: e,
            composerId: t
          }));
          _Tt(this._composerLogService, "[composer] updating diff", `${vbe}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const i = await this.retrieveDiff(t, e);
          i ? (n(i), await this._storageService.cursorDiskKVSet(`${vbe}:${t}:${e}`, JSON.stringify(i))) : this._composerLogService.error("[composer] No diff found for id", e);
        }
        async retrieveDiff(t, e) {
          if (!e || !t) throw new Error("[composer] diffId or composerId is undefined" + JSON.stringify({
            diffId: e,
            composerId: t
          }));
          _Tt(this._composerLogService, "[composer] retrieving diff", `${vbe}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${vbe}:${t}:${e}`);
          if (!n) return;
          const i = JSON.parse(n);
          return _Tt(this._composerLogService, "[composer] retrieved diff", {
            diff: i
          }), i;
        }
        async retrieveDiffBatch(t, e) {
          if (!t) throw new Error("[composer] composerId is undefined");
          if (e.length === 0) return new Map();
          _Tt(this._composerLogService, "[composer] retrieving batch of", e.length, "diffs for composer", t.slice(0, 4));
          const n = new Map();
          for (let i = 0; i < e.length; i += Afn) {
            const s = e.slice(i, i + Afn).map(a => `${vbe}:${t}:${a}`),
              o = await this._storageService.cursorDiskKVGetBatch(s);
            for (const [a, l] of o) {
              const c = a.split(":").pop();
              try {
                const u = JSON.parse(l);
                n.set(c, u), _Tt(this._composerLogService, "[composer] retrieved diff from batch", `${vbe}:${t.slice(0, 4)}:${c.slice(0, 4)}`);
              } catch (u) {
                this._composerLogService.error("[composer] Failed to parse diff", c, u);
              }
            }
          }
          return n;
        }
        async deleteDiff(t, e) {
          if (!e || !t) throw new Error("[composer] diffId or composerId is undefined" + JSON.stringify({
            diffId: e,
            composerId: t
          }));
          _Tt(this._composerLogService, "[composer] deleting diff", `${vbe}:${t.slice(0, 4)}:${e.slice(0, 4)}`), await this._storageService.cursorDiskKVSet(`${vbe}:${t}:${e}`, void 0);
        }
        async copyComposerDiffs(t) {
          const {
            srcComposerId: e,
            destComposerId: n
          } = t;
          if (!e || !n) throw new Error("[composer] srcComposerId or destComposerId is undefined");
          if (e === n) return;
          const i = `${vbe}:${e}:`,
            r = await this._storageService.cursorDiskKVGetPrefix(i);
          await Promise.all(r.map(([s, o]) => this._storageService.cursorDiskKVSet(`${vbe}:${n}:${s.slice(i.length)}`, o)));
        }
        async clearComposerDiffs(t) {
          if (!t) throw new Error("[composer] composerId is undefined");
          return _Tt(this._composerLogService, "[composer] clearing all diffs for composer", t), this._storageService.cursorDiskKVClearPrefix(`${vbe}:${t}:`).catch(e => {
            this._composerLogService.error(`[composer] Error clearing diffs for composer ${t}:`, e);
          });
        }
      }, Ae([la("ComposerCodeBlockDiffStorageService.storeDiff")], qFe.prototype, "storeDiff", null), Ae([la("ComposerCodeBlockDiffStorageService.updateDiff")], qFe.prototype, "updateDiff", null), Ae([la("ComposerCodeBlockDiffStorageService.retrieveDiff")], qFe.prototype, "retrieveDiff", null), Ae([la("ComposerCodeBlockDiffStorageService.retrieveDiffBatch")], qFe.prototype, "retrieveDiffBatch", null), Ae([la("ComposerCodeBlockDiffStorageService.deleteDiff")], qFe.prototype, "deleteDiff", null), Ae([la("ComposerCodeBlockDiffStorageService.copyComposerDiffs")], qFe.prototype, "copyComposerDiffs", null), Ae([la("ComposerCodeBlockDiffStorageService.clearComposerDiffs")], qFe.prototype, "clearComposerDiffs", null), qFe = Ae([F(0, yi), F(1, ES)], qFe), Cn(bTt, qFe, 1);
    }
  }),
  Gns = {};
fa(Gns, {
  IModelConfigService: () => Om
});
var Om,
  qf = L({
    "modelConfigServiceTypes.js"() {
      "use strict";

      E(), kt(), Om = Qn("modelConfigService");
    }
  });
function Exk(t, e) {
  switch (e) {
    case uu.NO_STORAGE:
    case uu.NO_TRAINING:
      return !0;
  }
  return t;
}
function Ixk(t) {
  return t.mirrored === t.durable ? t.mirrored : t.durable;
}
var ts,
  TJa,
  pxn,
  qns,
  EJa,
  zns,
  DTi,
  Vns,
  Kns,
  Yns,
  IJa,
  xJa,
  Xns,
  Qns,
  Zns,
  AJa,
  RJa,
  PJa,
  NTi,
  cie,
  OQm,
  Rs = L({
    "authenticationService.js"() {
      "use strict";

      E(), kt(), aI(), ts = gl("authenticationService"), TJa = "cursorAuth/stripeCustomerId", pxn = "cursorAuth/stripeMembershipType", qns = "cursorAuth/stripeMembershipAuthId", EJa = "cursorAuth/hasInvalidatedMembershipForUnifiedSemanticsV2", zns = "cursorAuth/stripeSubscriptionStatus", DTi = "cursorAuth/cachedEmail", Vns = "cursorAuth/cachedSignUpType", Kns = "cursorAuth/cachedScopedProfile", Yns = "cursorAuth/cachedTeam", IJa = "cursorai/donotchange/privacyMode", xJa = "cursorai/donotchange/newPrivacyMode2", Xns = "cursorai/donotchange/newPrivacyModeHoursRemainingInGracePeriod", Qns = "cursorai/donotchange/partnerDataShare", Zns = "cursorai/donotchange/hasReconciledNewPrivacyModeWithServerOnUpgrade", AJa = ["claude-3-opus-20240229", "claude-3-sonnet-20240229", "claude-3-haiku-20240307"], RJa = ["gemini-1.5-flash", "gemini-1.5-flash-8b"], PJa = ["us.anthropic.claude-sonnet-4-20250514-v1:0", "us.anthropic.claude-sonnet-4-5-20250929-v1:0", "us.anthropic.claude-sonnet-4-6", "us.anthropic.claude-opus-5", "us.anthropic.claude-sonnet-5", "us.anthropic.claude-fable-5", "us.anthropic.claude-3-5-haiku-20241022-v1:0", "us.anthropic.claude-haiku-4-5-20251001-v1:0", "us.anthropic.claude-opus-4-20250514-v1:0", "us.anthropic.claude-opus-4-1-20250805-v1:0", "us.anthropic.claude-opus-4-5-20251101-v1:0", "us.anthropic.claude-opus-4-6-v1", "us.anthropic.claude-opus-4-7", "us.anthropic.claude-opus-4-8", "us.anthropic.claude-opus-5-5", "us.anthropic.claude-sonnet-5-5"], NTi = {
        [uu.NO_STORAGE]: 1,
        [uu.NO_TRAINING]: 2,
        [uu.USAGE_DATA_TRAINING_ALLOWED]: 3,
        [uu.USAGE_CODEBASE_TRAINING_ALLOWED]: 4
      }, cie = (t => (t.UNKNOWN = "unknown", t.AUTH_0 = "Auth_0", t.GOOGLE = "Google", t.GITHUB = "Github", t.WORKOS = "WorkOS", t.GROK = "Grok", t.X = "X", t))(cie || {}), OQm = !1;
    }
  });
async function xxk(t, e) {
  let n;
  try {
    return await Promise.race([t.then(() => !1), new Promise(i => {
      n = setTimeout(() => i(!0), e);
    })]);
  } finally {
    n !== void 0 && clearTimeout(n);
  }
}
async function* Axk(t, e) {
  const n = t[Symbol.asyncIterator]();
  let i, r, s;
  const o = () => {
    if (r = void 0, s === void 0 || i === void 0) return;
    const a = i - Date.now();
    if (a > 0) {
      r = setTimeout(o, a);
      return;
    }
    const l = s;
    s = void 0;
    try {
      e.onTimeout();
    } finally {
      l(e.timeoutError);
    }
  };
  try {
    for (;;) {
      i = Date.now() + e.timeoutMs, r ??= setTimeout(o, Math.max(0, e.timeoutMs));
      const a = new Promise((c, u) => {
          s = u;
        }),
        l = await Promise.race([n.next(), a]);
      if (i = void 0, s = void 0, l.done) return;
      yield l.value;
    }
  } finally {
    i = void 0, s = void 0, r !== void 0 && clearTimeout(r), await n.return?.();
  }
}
function MJa(t) {
  const e = t.generation;
  return {
    isCurrent: () => t.generation === e,
    throwIfStale: () => {
      if (t.generation !== e) throw new Mc();
    }
  };
}
function DJa(t) {
  return t instanceof LJa || t instanceof Error && t.name === "RequestDeadlineError";
}
function aV(t, e) {
  const {
      timeoutMs: n,
      signal: i
    } = e,
    r = new AbortController(),
    s = i === void 0 ? r.signal : AbortSignal.any([i, r.signal]);
  return new Promise((o, a) => {
    if (i?.aborted) {
      a(i.reason);
      return;
    }
    let l, c;
    const u = () => {
      l !== void 0 && (clearTimeout(l), l = void 0), c !== void 0 && (i?.removeEventListener("abort", c), c = void 0);
    };
    c = () => {
      u(), a(i.reason);
    }, l = setTimeout(() => {
      l = void 0, u();
      const h = new LJa(n, e.onTimeoutMessage);
      r.abort(h), a(h);
    }, n), i?.addEventListener("abort", c);
    let d;
    try {
      d = t(s);
    } catch (h) {
      d = Promise.reject(h);
    }
    d.then(o, a).finally(u);
  });
}