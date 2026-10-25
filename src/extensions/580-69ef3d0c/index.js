"use strict";

exports.id = 580, exports.ids = [173, 580], exports.modules = {
  29580(t, e, n) {
    n.d(e, {
      OW: () => a,
      createRemoteEgressKindLatch: () => s,
      createRemoteEgressLatchedTransport: () => c,
      rg: () => i
    });
    var r = n(93173);
    const o = "connection aborted (remote egress probe latched external)";
    function i() {
      return Object.assign(new Error(o), {
        code: "ECONNRESET"
      });
    }
    function s(t) {
      let e = t?.initial;
      const n = new Set(),
        o = t => {
          for (const e of n) e(t);
        },
        i = (n, r) => {
          if (void 0 !== e) return !1;
          e = n;
          const i = r?.source ?? ("external" === n ? "probe" : "run_first_byte"),
            s = r?.reason ?? "none",
            c = {
              kind: n,
              source: i,
              reason: s
            };
          return t?.onDecision?.(c), "external" === n ? (t?.onExternal?.(s), o({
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
        resolveKind: () => e ?? "builtin",
        peekKind: () => e,
        latch: i,
        applyProbeResult(t) {
          const e = function (t) {
            if (t.ok || !(0, r.j2)(t.reason)) return {
              kind: "builtin"
            };
            return {
              kind: "external",
              reason: t.reason
            };
          }(t);
          return "external" === e.kind ? i("external", {
            source: "probe",
            reason: e.reason
          }) : t.ok && t.url.length > 0 && i("builtin", {
            source: "probe",
            reason: "none"
          }), e;
        },
        subscribe: t => (n.add(t), () => {
          n.delete(t);
        })
      };
    }
    function c(t) {
      let e;
      const n = () => (e ??= t.createExternal(), e);
      return {
        run: (e, o, s) => async function* (t) {
          const e = t.latch.peekKind();
          if ("external" === e) return void (yield* t.getExternal().run(t.ctx, t.request, t.options));
          if ("builtin" === e) return void (yield* t.builtin.run(t.ctx, t.request, t.options));
          const n = new AbortController();
          let o = !1;
          const s = t.latch.subscribe(t => {
            "external" !== t.kind || o || n.abort();
          });
          try {
            for await (const e of t.builtin.run(t.ctx, t.request, {
              ...t.options,
              signal: a(t.options.signal, n.signal)
            })) o = !0, t.latch.latch("builtin", {
              source: "run_first_byte"
            }), yield e;
            t.latch.latch("builtin", {
              source: "run_first_byte"
            });
          } catch (e) {
            if (!o && n.signal.aborted && !t.options.signal.aborted) throw i();
            throw !o && (0, r.iL)(e) && t.latch.latch("external", {
              source: "run_connect_error",
              reason: (0, r.m9)(e)
            }), e;
          } finally {
            s();
          }
        }({
          builtin: t.builtin,
          getExternal: n,
          latch: t.latch,
          ctx: e,
          request: o,
          options: s
        })
      };
    }
    function a(t, e) {
      const n = AbortSignal.any;
      if ("function" == typeof n) return n([t, e]);
      const r = new AbortController(),
        o = () => {
          r.abort();
        };
      return t.aborted || e.aborted ? (r.abort(), r.signal) : (t.addEventListener("abort", o, {
        once: !0
      }), e.addEventListener("abort", o, {
        once: !0
      }), r.signal);
    }
  },
  93173(t, e, n) {
    n.d(e, {
      createRemoteEgressFailoverReporter: () => f,
      iL: () => l,
      j2: () => u,
      loadServerAgentnUrlOverlay: () => i,
      m9: () => s,
      probeRemoteAgentBackendEgress: () => d
    });
    var r = n(32467),
      o = n(41692);
    async function i(t) {
      try {
        return function (t) {
          if (!t || "object" != typeof t) return;
          const e = t.agentUrlConfig,
            n = e?.agentnUrl ?? e?.agentn_url;
          return "string" == typeof n && n.length > 0 ? n : void 0;
        }(await t());
      } catch {
        return;
      }
    }
    function s(t) {
      const e = h(t);
      for (const t of e) {
        const e = c(p(t));
        if (void 0 !== e) return e;
      }
      for (const t of e) {
        const e = a(g(t));
        if (void 0 !== e) return e;
      }
      return "unknown";
    }
    function c(t) {
      if (void 0 !== t) return "ETIMEDOUT" === t || "ERR_SOCKET_TIMEOUT" === t || "UND_ERR_CONNECT_TIMEOUT" === t ? "timeout" : "EAI_AGAIN" === t ? "transient_dns" : "ENOTFOUND" === t || "EAI_FAIL" === t || "EAI_NONAME" === t || "EAI_NODATA" === t ? "dns" : "ECONNRESET" === t || "ECONNREFUSED" === t || "EPIPE" === t || "ECONNABORTED" === t || "ENETUNREACH" === t || "EHOSTUNREACH" === t ? "reset" : b(t, "") ? "tls" : v(t, "") ? "proxy" : void 0;
    }
    function a(t) {
      return /timed out|timeout/i.test(t) ? "timeout" : /read ECONNRESET|connect ECONNRESET|socket hang up/i.test(t) ? "reset" : b(void 0, t) ? "tls" : v(void 0, t) ? "proxy" : void 0;
    }
    function u(t) {
      return "timeout" === t || "reset" === t || "dns" === t || "tls" === t || "proxy" === t;
    }
    function l(t) {
      if (function (t) {
        return h(t).some(t => /Premature close|NGHTTP2|http\/2 stream|ERR_HTTP2_SESSION_ERROR/i.test(`${p(t) ?? ""} ${g(t)}`));
      }(t)) return !1;
      const e = s(t);
      return "transient_dns" === e || u(e);
    }
    async function d(t) {
      if (!t.remoteName) return {
        ok: !0,
        url: "",
        class: "ok"
      };
      const e = function (t) {
        const e = function (t) {
          const e = t.creds?.backendUrl,
            n = t.creds?.agentBackendUrlNonPrivacy?.default,
            r = (void 0 !== t.serverAgentnUrl && t.serverAgentnUrl.length > 0 && (void 0 === t.creds?.credentialsDisplayName || "Prod" === t.creds.credentialsDisplayName) ? t.serverAgentnUrl : n) || e;
          return t.http2Disabled ? void 0 === e || 0 === e.length ? void 0 : {
            url: e,
            http2: !1
          } : void 0 !== r && 0 !== r.length ? {
            url: r,
            http2: !0
          } : void 0;
        }(t);
        if (e) try {
          const t = new URL(e.url);
          if (!t.hostname) return;
          const n = t.port ? Number(t.port) : "http:" === t.protocol ? 80 : 443;
          if (!Number.isFinite(n) || n <= 0) return;
          return {
            host: t.hostname,
            port: n,
            url: e.url,
            http2: e.http2
          };
        } catch {
          return;
        }
      }({
        creds: t.creds,
        http2Disabled: t.http2Disabled,
        serverAgentnUrl: t.serverAgentnUrl
      });
      if (!e) return {
        ok: !0,
        url: "",
        class: "ok"
      };
      const n = t.timeoutMs ?? 5e3,
        r = await async function (t) {
          if (void 0 === t) return;
          try {
            const e = await t();
            if (!e || 0 === e.length) return;
            return [...e, ...o.rootCertificates];
          } catch {
            return;
          }
        }(t.loadSystemCertificates),
        i = await E(e, n, r, t.connectHttp2, t.connectTls);
      if (i.ok || "transient_dns" !== i.reason) return i;
      const s = await E(e, n, r, t.connectHttp2, t.connectTls);
      return s.ok || "transient_dns" !== s.reason ? s : {
        ...s,
        reason: "dns"
      };
    }
    function f(t) {
      let e = !1;
      return {
        announce(n) {
          e || (e = !0, t.info(`agent host: routing inference via local client (${n})`), t.structuredWarn("agent host: routing inference via local client", {
            reason: n
          }), t.metricsIncrement("agent_host.remote_egress_failover", {
            reason: n
          }), t.captureException(n));
        }
      };
    }
    function E(t, e, n, i, c) {
      return t.http2 ? function (t, e, n, r) {
        return new Promise(o => {
          let i = !1;
          const c = t => {
              i || (i = !0, o(t));
            },
            a = new URL(t.url).origin,
            u = r(a, {
              servername: t.host,
              timeout: e,
              ...(void 0 === n ? {} : {
                ca: n
              })
            }, () => {
              u.close(), c({
                ok: !0,
                url: t.url,
                class: "ok"
              });
            });
          u.setTimeout(e, () => {
            u.destroy(), c({
              ok: !1,
              reason: "timeout",
              url: t.url,
              host: t.host
            });
          }), u.once("error", e => {
            u.destroy(), c({
              ok: !1,
              reason: s(e),
              url: t.url,
              host: t.host
            });
          });
        });
      }(t, e, n, i ?? r.connect) : function (t, e, n, r) {
        return new Promise(o => {
          let i = !1;
          const c = t => {
              i || (i = !0, o(t));
            },
            a = r({
              host: t.host,
              port: t.port,
              servername: t.host,
              timeout: e,
              ...(void 0 === n ? {} : {
                ca: n
              })
            }, () => {
              a.destroy(), c({
                ok: !0,
                url: t.url,
                class: "ok"
              });
            });
          a.setTimeout(e, () => {
            a.destroy(), c({
              ok: !1,
              reason: "timeout",
              url: t.url,
              host: t.host
            });
          }), a.once("error", e => {
            a.destroy(), c({
              ok: !1,
              reason: s(e),
              url: t.url,
              host: t.host
            });
          });
        });
      }(t, e, n, c ?? o.connect);
    }
    function h(t) {
      const e = [],
        n = new Set();
      let r = t;
      for (; null != r && !n.has(r);) n.add(r), e.push(r), r = "object" == typeof r && "cause" in r ? r.cause : void 0;
      return e;
    }
    function p(t) {
      if ("object" == typeof t && null !== t && "code" in t && "string" == typeof t.code) return t.code;
    }
    function g(t) {
      return t instanceof Error ? t.message : null == t ? "" : String(t);
    }
    function b(t, e) {
      return !(void 0 === t || !(t.startsWith("ERR_TLS") || t.startsWith("ERR_SSL") || t.startsWith("CERT_") || "UNABLE_TO_VERIFY_LEAF_SIGNATURE" === t || "DEPTH_ZERO_SELF_SIGNED_CERT" === t)) || /certificate|unknown ca|self.signed|SSL alert|unable to verify/i.test(e);
    }
    function v(t, e) {
      return "EPROTO" === t || /407|proxy|tunneling socket|ERR_PROXY/i.test(e);
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/580.js.map
