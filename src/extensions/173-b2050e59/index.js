"use strict";

exports.id = 173, exports.ids = [173], exports.modules = {
  93173(t, e, n) {
    n.d(e, {
      createRemoteEgressFailoverReporter: () => f,
      iL: () => l,
      j2: () => a,
      loadServerAgentnUrlOverlay: () => s,
      m9: () => i,
      probeRemoteAgentBackendEgress: () => d
    });
    var r = n(32467),
      o = n(41692);
    async function s(t) {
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
    function i(t) {
      const e = h(t);
      for (const t of e) {
        const e = c(p(t));
        if (void 0 !== e) return e;
      }
      for (const t of e) {
        const e = u(m(t));
        if (void 0 !== e) return e;
      }
      return "unknown";
    }
    function c(t) {
      if (void 0 !== t) return "ETIMEDOUT" === t || "ERR_SOCKET_TIMEOUT" === t || "UND_ERR_CONNECT_TIMEOUT" === t ? "timeout" : "EAI_AGAIN" === t ? "transient_dns" : "ENOTFOUND" === t || "EAI_FAIL" === t || "EAI_NONAME" === t || "EAI_NODATA" === t ? "dns" : "ECONNRESET" === t || "ECONNREFUSED" === t || "EPIPE" === t || "ECONNABORTED" === t || "ENETUNREACH" === t || "EHOSTUNREACH" === t ? "reset" : v(t, "") ? "tls" : R(t, "") ? "proxy" : void 0;
    }
    function u(t) {
      return /timed out|timeout/i.test(t) ? "timeout" : /read ECONNRESET|connect ECONNRESET|socket hang up/i.test(t) ? "reset" : v(void 0, t) ? "tls" : R(void 0, t) ? "proxy" : void 0;
    }
    function a(t) {
      return "timeout" === t || "reset" === t || "dns" === t || "tls" === t || "proxy" === t;
    }
    function l(t) {
      if (function (t) {
        return h(t).some(t => /Premature close|NGHTTP2|http\/2 stream|ERR_HTTP2_SESSION_ERROR/i.test(`${p(t) ?? ""} ${m(t)}`));
      }(t)) return !1;
      const e = i(t);
      return "transient_dns" === e || a(e);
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
        s = await E(e, n, r, t.connectHttp2, t.connectTls);
      if (s.ok || "transient_dns" !== s.reason) return s;
      const i = await E(e, n, r, t.connectHttp2, t.connectTls);
      return i.ok || "transient_dns" !== i.reason ? i : {
        ...i,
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
    function E(t, e, n, s, c) {
      return t.http2 ? function (t, e, n, r) {
        return new Promise(o => {
          let s = !1;
          const c = t => {
              s || (s = !0, o(t));
            },
            u = new URL(t.url).origin,
            a = r(u, {
              servername: t.host,
              timeout: e,
              ...(void 0 === n ? {} : {
                ca: n
              })
            }, () => {
              a.close(), c({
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
              reason: i(e),
              url: t.url,
              host: t.host
            });
          });
        });
      }(t, e, n, s ?? r.connect) : function (t, e, n, r) {
        return new Promise(o => {
          let s = !1;
          const c = t => {
              s || (s = !0, o(t));
            },
            u = r({
              host: t.host,
              port: t.port,
              servername: t.host,
              timeout: e,
              ...(void 0 === n ? {} : {
                ca: n
              })
            }, () => {
              u.destroy(), c({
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
              reason: i(e),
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
    function m(t) {
      return t instanceof Error ? t.message : null == t ? "" : String(t);
    }
    function v(t, e) {
      return !(void 0 === t || !(t.startsWith("ERR_TLS") || t.startsWith("ERR_SSL") || t.startsWith("CERT_") || "UNABLE_TO_VERIFY_LEAF_SIGNATURE" === t || "DEPTH_ZERO_SELF_SIGNED_CERT" === t)) || /certificate|unknown ca|self.signed|SSL alert|unable to verify/i.test(e);
    }
    function R(t, e) {
      return "EPROTO" === t || /407|proxy|tunneling socket|ERR_PROXY/i.test(e);
    }
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-agent-host/dist/173.js.map
