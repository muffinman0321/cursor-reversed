"use strict";

exports.id = 432, exports.ids = [173, 432, 580], exports.modules = {
  29580(t, n, e) {
    e.d(n, {
      OW: () => c,
      createRemoteEgressKindLatch: () => s,
      createRemoteEgressLatchedTransport: () => a,
      rg: () => i
    });
    var r = e(93173);
    const o = "connection aborted (remote egress probe latched external)";
    function i() {
      return Object.assign(new Error(o), {
        code: "ECONNRESET"
      });
    }
    function s(t) {
      let n = t?.initial;
      const e = new Set(),
        o = t => {
          for (const n of e) n(t);
        },
        i = (e, r) => {
          if (void 0 !== n) return !1;
          n = e;
          const i = r?.source ?? ("external" === e ? "probe" : "run_first_byte"),
            s = r?.reason ?? "none",
            a = {
              kind: e,
              source: i,
              reason: s
            };
          return t?.onDecision?.(a), "external" === e ? (t?.onExternal?.(s), o({
            kind: "external",
            reason: s
          }), !0) : (o({
            kind: "builtin"
          }), !0);
        };
      return void 0 !== t?.initial && t.onDecision?.({
        kind: t.initial,
        source: t.initialSource ?? "setting",
        reason: "none"
      }), {
        resolveKind: () => n ?? "builtin",
        peekKind: () => n,
        latch: i,
        applyProbeResult(t) {
          const n = function (t) {
            if (t.ok || !(0, r.j2)(t.reason)) return {
              kind: "builtin"
            };
            return {
              kind: "external",
              reason: t.reason
            };
          }(t);
          return "external" === n.kind ? i("external", {
            source: "probe",
            reason: n.reason
          }) : t.ok && t.url.length > 0 && i("builtin", {
            source: "probe",
            reason: "none"
          }), n;
        },
        subscribe: t => (e.add(t), () => {
          e.delete(t);
        })
      };
    }
    function a(t) {
      let n;
      const e = () => (n ??= t.createExternal(), n);
      return {
        run: (n, o, s) => async function* (t) {
          const n = t.latch.peekKind();
          if ("external" === n) return void (yield* t.getExternal().run(t.ctx, t.request, t.options));
          if ("builtin" === n) return void (yield* t.builtin.run(t.ctx, t.request, t.options));
          const e = new AbortController();
          let o = !1;
          const s = t.latch.subscribe(t => {
            "external" !== t.kind || o || e.abort();
          });
          try {
            for await (const n of t.builtin.run(t.ctx, t.request, {
              ...t.options,
              signal: c(t.options.signal, e.signal)
            })) o = !0, t.latch.latch("builtin", {
              source: "run_first_byte"
            }), yield n;
            t.latch.latch("builtin", {
              source: "run_first_byte"
            });
          } catch (n) {
            if (!o && e.signal.aborted && !t.options.signal.aborted) throw i();
            throw !o && (0, r.iL)(n) && t.latch.latch("external", {
              source: "run_connect_error",
              reason: (0, r.m9)(n)
            }), n;
          } finally {
            s();
          }
        }({
          builtin: t.builtin,
          getExternal: e,
          latch: t.latch,
          ctx: n,
          request: o,
          options: s
        })
      };
    }
    function c(t, n) {
      const e = AbortSignal.any;
      if ("function" == typeof e) return e([t, n]);
      const r = new AbortController(),
        o = () => {
          r.abort();
        };
      return t.aborted || n.aborted ? (r.abort(), r.signal) : (t.addEventListener("abort", o, {
        once: !0
      }), n.addEventListener("abort", o, {
        once: !0
      }), r.signal);
    }
  },
  93173(t, n, e) {
    e.d(n, {
      createRemoteEgressFailoverReporter: () => f,
      iL: () => u,
      j2: () => l,
      loadServerAgentnUrlOverlay: () => i,
      m9: () => s,
      probeRemoteAgentBackendEgress: () => d
    });
    var r = e(32467),
      o = e(41692);
    async function i(t) {
      try {
        return function (t) {
          if (!t || "object" != typeof t) return;
          const n = t.agentUrlConfig,
            e = n?.agentnUrl ?? n?.agentn_url;
          return "string" == typeof e && e.length > 0 ? e : void 0;
        }(await t());
      } catch {
        return;
      }
    }
    function s(t) {
      const n = E(t);
      for (const t of n) {
        const n = a(p(t));
        if (void 0 !== n) return n;
      }
      for (const t of n) {
        const n = c(b(t));
        if (void 0 !== n) return n;
      }
      return "unknown";
    }
    function a(t) {
      if (void 0 !== t) return "ETIMEDOUT" === t || "ERR_SOCKET_TIMEOUT" === t || "UND_ERR_CONNECT_TIMEOUT" === t ? "timeout" : "EAI_AGAIN" === t ? "transient_dns" : "ENOTFOUND" === t || "EAI_FAIL" === t || "EAI_NONAME" === t || "EAI_NODATA" === t ? "dns" : "ECONNRESET" === t || "ECONNREFUSED" === t || "EPIPE" === t || "ECONNABORTED" === t || "ENETUNREACH" === t || "EHOSTUNREACH" === t ? "reset" : g(t, "") ? "tls" : v(t, "") ? "proxy" : void 0;
    }
    function c(t) {
      return /timed out|timeout/i.test(t) ? "timeout" : /read ECONNRESET|connect ECONNRESET|socket hang up/i.test(t) ? "reset" : g(void 0, t) ? "tls" : v(void 0, t) ? "proxy" : void 0;
    }
    function l(t) {
      return "timeout" === t || "reset" === t || "dns" === t || "tls" === t || "proxy" === t;
    }
    function u(t) {
      if (function (t) {
        return E(t).some(t => /Premature close|NGHTTP2|http\/2 stream|ERR_HTTP2_SESSION_ERROR/i.test(`${p(t) ?? ""} ${b(t)}`));
      }(t)) return !1;
      const n = s(t);
      return "transient_dns" === n || l(n);
    }
    async function d(t) {
      if (!t.remoteName) return {
        ok: !0,
        url: "",
        class: "ok"
      };
      const n = function (t) {
        const n = function (t) {
          const n = t.creds?.backendUrl,
            e = t.creds?.agentBackendUrlNonPrivacy?.default,
            r = (void 0 !== t.serverAgentnUrl && t.serverAgentnUrl.length > 0 && (void 0 === t.creds?.credentialsDisplayName || "Prod" === t.creds.credentialsDisplayName) ? t.serverAgentnUrl : e) || n;
          return t.http2Disabled ? void 0 === n || 0 === n.length ? void 0 : {
            url: n,
            http2: !1
          } : void 0 !== r && 0 !== r.length ? {
            url: r,
            http2: !0
          } : void 0;
        }(t);
        if (n) try {
          const t = new URL(n.url);
          if (!t.hostname) return;
          const e = t.port ? Number(t.port) : "http:" === t.protocol ? 80 : 443;
          if (!Number.isFinite(e) || e <= 0) return;
          return {
            host: t.hostname,
            port: e,
            url: n.url,
            http2: n.http2
          };
        } catch {
          return;
        }
      }({
        creds: t.creds,
        http2Disabled: t.http2Disabled,
        serverAgentnUrl: t.serverAgentnUrl
      });
      if (!n) return {
        ok: !0,
        url: "",
        class: "ok"
      };
      const e = t.timeoutMs ?? 5e3,
        r = await async function (t) {
          if (void 0 === t) return;
          try {
            const n = await t();
            if (!n || 0 === n.length) return;
            return [...n, ...o.rootCertificates];
          } catch {
            return;
          }
        }(t.loadSystemCertificates),
        i = await h(n, e, r, t.connectHttp2, t.connectTls);
      if (i.ok || "transient_dns" !== i.reason) return i;
      const s = await h(n, e, r, t.connectHttp2, t.connectTls);
      return s.ok || "transient_dns" !== s.reason ? s : {
        ...s,
        reason: "dns"
      };
    }
    function f(t) {
      let n = !1;
      return {
        announce(e) {
          n || (n = !0, t.info(`agent host: routing inference via local client (${e})`), t.structuredWarn("agent host: routing inference via local client", {
            reason: e
          }), t.metricsIncrement("agent_host.remote_egress_failover", {
            reason: e
          }), t.captureException(e));
        }
      };
    }
    function h(t, n, e, i, a) {
      return t.http2 ? function (t, n, e, r) {
        return new Promise(o => {
          let i = !1;
          const a = t => {
              i || (i = !0, o(t));
            },
            c = new URL(t.url).origin,
            l = r(c, {
              servername: t.host,
              timeout: n,
              ...(void 0 === e ? {} : {
                ca: e
              })
            }, () => {
              l.close(), a({
                ok: !0,
                url: t.url,
                class: "ok"
              });
            });
          l.setTimeout(n, () => {
            l.destroy(), a({
              ok: !1,
              reason: "timeout",
              url: t.url,
              host: t.host
            });
          }), l.once("error", n => {
            l.destroy(), a({
              ok: !1,
              reason: s(n),
              url: t.url,
              host: t.host
            });
          });
        });
      }(t, n, e, i ?? r.connect) : function (t, n, e, r) {
        return new Promise(o => {
          let i = !1;
          const a = t => {
              i || (i = !0, o(t));
            },
            c = r({
              host: t.host,
              port: t.port,
              servername: t.host,
              timeout: n,
              ...(void 0 === e ? {} : {
                ca: e
              })
            }, () => {
              c.destroy(), a({
                ok: !0,
                url: t.url,
                class: "ok"
              });
            });
          c.setTimeout(n, () => {
            c.destroy(), a({
              ok: !1,
              reason: "timeout",
              url: t.url,
              host: t.host
            });
          }), c.once("error", n => {
            c.destroy(), a({
              ok: !1,
              reason: s(n),
              url: t.url,
              host: t.host
            });
          });
        });
      }(t, n, e, a ?? o.connect);
    }
    function E(t) {
      const n = [],
        e = new Set();
      let r = t;
      for (; null != r && !e.has(r);) e.add(r), n.push(r), r = "object" == typeof r && "cause" in r ? r.cause : void 0;
      return n;
    }
    function p(t) {
      if ("object" == typeof t && null !== t && "code" in t && "string" == typeof t.code) return t.code;
    }
    function b(t) {
      return t instanceof Error ? t.message : null == t ? "" : String(t);
    }
    function g(t, n) {
      return !(void 0 === t || !(t.startsWith("ERR_TLS") || t.startsWith("ERR_SSL") || t.startsWith("CERT_") || "UNABLE_TO_VERIFY_LEAF_SIGNATURE" === t || "DEPTH_ZERO_SELF_SIGNED_CERT" === t)) || /certificate|unknown ca|self.signed|SSL alert|unable to verify/i.test(n);
    }
    function v(t, n) {
      return "EPROTO" === t || /407|proxy|tunneling socket|ERR_PROXY/i.test(n);
    }
  },
  93432(t, n, e) {
    e.d(n, {
      createRemoteEgressLatchedInferenceTransport: () => i
    });
    var r = e(29580),
      o = e(93173);
    function i(t) {
      let n;
      const e = () => (n ??= t.createExternal(), n);
      let r;
      const i = () => "external" === t.latch.peekKind() || void 0 !== r,
        a = n => {
          const e = (0, o.m9)(n);
          t.latch.latch("external", {
            source: "inference_connect_error",
            reason: e
          }) || "builtin" === t.latch.peekKind() && void 0 === r && (r = e, t.onInferenceHop?.(e));
        },
        c = t.builtin.transport;
      return {
        transport: {
          unary: (n, r, o, l, u, d, f) => s({
            latch: t.latch,
            isExternal: i,
            onBuiltinConnectError: a,
            signal: o,
            builtin: t => c.unary(n, r, t, l, u, d, f),
            external: () => e().unary(n, r, o, l, u, d, f)
          }),
          stream: (n, r, o, l, u, d, f) => s({
            latch: t.latch,
            isExternal: i,
            onBuiltinConnectError: a,
            signal: o,
            builtin: t => c.stream(n, r, t, l, u, d, f),
            external: () => e().stream(n, r, o, l, u, d, f)
          })
        },
        isHttp2TransportFor: n => !!i() || t.builtin.isHttp2TransportFor(n)
      };
    }
    async function s(t) {
      if (t.isExternal()) return t.external();
      if ("builtin" === t.latch.peekKind()) try {
        return await t.builtin(t.signal);
      } catch (n) {
        throw !0 !== t.signal?.aborted && (0, o.iL)(n) && t.onBuiltinConnectError(n), n;
      }
      const n = new AbortController();
      let e = !1;
      const i = t.latch.subscribe(t => {
        "external" !== t.kind || e || n.abort();
      });
      try {
        const o = await t.builtin(void 0 === t.signal ? n.signal : (0, r.OW)(t.signal, n.signal));
        return e = !0, o;
      } catch (i) {
        if (e = !0, !0 === t.signal?.aborted) throw i;
        if (n.signal.aborted) throw (0, r.rg)();
        throw (0, o.iL)(i) && t.onBuiltinConnectError(i), i;
      } finally {
        i();
      }
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/432.js.map
