var re = r(61667),
        ne = r(5218),
        se = r(98106);
      function oe(e) {
        return e instanceof ae ? e.connectCode : e instanceof ne.T ? e.code : "object" == typeof e && null !== e && "code" in e ? je(e.code) : void 0;
      }
      function ie(e, t) {
        return oe(e) === t;
      }
      class ae extends Error {
        constructor(e) {
          const t = ve(e.cause);
          super(t.length > 0 ? t : "Agent store mint failed", {
            cause: e.cause
          }), this.name = "AgentStoreMintFailedError", this.cause = e.cause, this.connectCode = function (e) {
            if (e instanceof ne.T) return e.code;
            if ("object" != typeof e || null === e || !("code" in e)) return;
            return je(e.code);
          }(e.cause), this.retryAfterMs = e.retryAfterMs, this.attempts = e.attempts;
        }
      }
      function ce(e) {
        return e instanceof ae;
      }
      function le(e) {
        const t = new Set();
        let r = e;
        for (; null != r && !t.has(r);) {
          if (ce(r)) return !0;
          if (t.add(r), "object" != typeof r || !("cause" in r)) return !1;
          r = r.cause;
        }
        return !1;
      }
      function ue(e) {
        return e instanceof ae ? e.cause : e;
      }
      function de(e) {
        const t = oe(e);
        return t === se.C.InvalidArgument || t === se.C.NotFound || t === se.C.FailedPrecondition;
      }
      function pe(e) {
        if (function (e) {
          for (const t of ye(e)) if (t instanceof ne.T && t.findDetails(z.vj).some(e => me.has(e.error))) return !0;
          return !1;
        }(e) || function (e) {
          for (const t of ye(e)) for (const e of be(t)) {
            const t = e.toLowerCase();
            if (he.some(e => t.includes(e))) return !0;
          }
          return !1;
        }(e)) return !1;
        for (const t of ye(e)) {
          if (t instanceof i) return !0;
          if (we(t)) return !0;
          const e = oe(t);
          if (e === se.C.Unauthenticated || e === se.C.PermissionDenied) return !0;
        }
        return !1;
      }
      const me = new Set([z.yM.NOT_LOGGED_IN, z.yM.INVALID_AUTH_ID, z.yM.AUTH_TOKEN_NOT_FOUND, z.yM.AUTH_TOKEN_EXPIRED]),
        he = ["private worker is not connected", "private worker does not match the authenticated caller", "background composer is not live for private worker agent-store minting", "private worker is not assigned to this background composer"],
        fe = new Set(["Agent store not found.", "Background composer not found."]);
      function ge(e) {
        return oe(e) === se.C.NotFound && ye(e).some(e => {
          if ("object" != typeof e || null === e) return !1;
          if ("rawMessage" in e && "string" == typeof e.rawMessage && fe.has(e.rawMessage)) return !0;
          const t = "details" in e ? e.details : void 0;
          return Array.isArray(t) && t.some(e => fe.has(function (e) {
            if ("object" != typeof e || null === e) return "";
            if (e instanceof z.vj) return e.details?.detail ?? "";
            if ("type" in e && e.type === z.vj.typeName) {
              const t = "value" in e ? function (e) {
                if (e instanceof Uint8Array) return e;
                if ("object" != typeof e || null === e) return;
                const t = "data" in e && Array.isArray(e.data) ? e.data : e;
                if ("object" != typeof t || null === t) return;
                const r = Object.values(t);
                return r.length > 0 && r.every(e => "number" == typeof e) ? Uint8Array.from(r) : void 0;
              }(e.value) : void 0;
              if (void 0 !== t) try {
                return z.vj.fromBinary(t).details?.detail ?? "";
              } catch {}
              const r = "debug" in e ? e.debug : void 0,
                n = "object" == typeof r && null !== r && "details" in r ? r.details : void 0;
              return "object" == typeof n && null !== n && "detail" in n && "string" == typeof n.detail ? n.detail : "";
            }
            if ("getType" in e && "function" == typeof e.getType && "details" in e) {
              const t = e.details;
              if (e.getType().typeName === z.vj.typeName && "object" == typeof t && null !== t && "detail" in t && "string" == typeof t.detail) return t.detail;
            }
            return "";
          }(e)));
        });
      }
      function ye(e) {
        const t = [],
          r = new Set();
        let n = e;
        for (; null != n && "object" == typeof n && !r.has(n);) r.add(n), t.push(n), n = "cause" in n ? n.cause : void 0;
        return t;
      }
      function we(e) {
        if (!function (e) {
          const t = e.toLowerCase();
          return t.includes("agent store sync is not enabled") || t.includes("agent store sync is not available in legacy privacy mode") || t.includes("private worker agent-store sync is not enabled");
        }(ve(e))) return !1;
        const t = oe(e);
        return void 0 === t || t === se.C.InvalidArgument || t === se.C.PermissionDenied;
      }
      function ve(e) {
        return e instanceof Error ? e.message : "string" == typeof e ? e : "";
      }
      function _e(e) {
        const t = `${e.key}=`,
          r = e.haystack.indexOf(t);
        if (r < 0) return;
        const n = e.haystack.slice(r + t.length),
          s = n.search(/\s/),
          o = (s < 0 ? n : n.slice(0, s)).trim();
        return o.length > 0 ? o : void 0;
      }
      function be(e) {
        const t = [],
          r = ve(e);
        if (r.length > 0 && t.push(r), e instanceof ne.T) for (const r of e.findDetails(z.vj)) {
          const e = r.details?.detail;
          "string" == typeof e && e.length > 0 && t.push(e);
          const n = r.details?.title;
          "string" == typeof n && n.length > 0 && t.push(n);
        }
        return t;
      }
      function Se(e) {
        const t = e.trim();
        return "Error" === t || "[failed_precondition] Error" === t || /^\[[^\]]+\] Error$/.test(t);
      }
      function ke(e) {
        const t = e.indexOf(". marker=");
        if (t > 0) return e.slice(0, t + 1).trim();
        const r = e.indexOf(" marker=");
        return r > 0 ? e.slice(0, r).trim() : e;
      }
      function xe(e, t) {
        const r = ue(e),
          n = ve(r).trim();
        if (n.length > 0 && !Se(n)) return ke(n);
        if (r instanceof ne.T) {
          const e = r.rawMessage.trim();
          if (e.length > 0 && !Se(e)) return ke(e);
          for (const e of r.findDetails(z.vj)) {
            const t = e.details?.title?.trim();
            if (void 0 !== t && t.length > 0 && !Se(t)) return ke(t);
            const r = e.details?.detail?.trim();
            if (void 0 !== r && r.length > 0 && !Se(r)) return ke(r);
          }
        }
        return t;
      }
      function Ee(e) {
        const t = ue(e);
        if (!ie(t, se.C.FailedPrecondition) && !ie(t, se.C.InvalidArgument)) return;
        const r = be(t).find(e => e.includes("agent_store_quota_exceeded"));
        if (void 0 === r) return;
        const n = _e({
            haystack: r,
            key: "limit_bytes"
          }),
          s = _e({
            haystack: r,
            key: "usage_bytes"
          });
        return {
          scopeKind: _e({
            haystack: r,
            key: "scope"
          }) ?? "store",
          resource: _e({
            haystack: r,
            key: "resource"
          }) ?? "storage_bytes",
          limitBytes: void 0 !== n ? Number(n) : 0,
          usageBytes: void 0 !== s ? Number(s) : 0,
          storeId: _e({
            haystack: r,
            key: "store_id"
          }) ?? ""
        };
      }
      function Ie(e) {
        const t = Ce(e, "Retry-After");
        if (void 0 === t) return;
        const r = Number.parseInt(t.trim(), 10);
        return !Number.isFinite(r) || r < 0 ? void 0 : 1e3 * r;
      }
      function Te(e) {
        const t = Ce(e, "x-cursor-agent-store-retry-after-ms");
        if (void 0 === t) return;
        const r = Number.parseInt(t.trim(), 10);
        return !Number.isFinite(r) || r < 0 ? void 0 : r;
      }
      function Ce(e, t) {
        for (const r of ye(e)) {
          const e = Pe(r, t);
          if (void 0 !== e) return e;
        }
      }
      function Pe(e, t) {
        if (e instanceof ne.T) {
          const r = e.metadata.get(t);
          if (null !== r && r.length > 0) return r;
        }
        if ("object" != typeof e || null === e || !("metadata" in e)) return;
        const r = e.metadata;
        if (r instanceof Headers) {
          const e = r.get(t);
          if (null !== e && e.length > 0) return e;
        }
      }
      function Ae(e) {
        if (we(e)) return Ie(e);
      }
      function Re(e) {
        const t = ue(e),
          r = oe(t),
          n = function (e) {
            if ("object" == typeof e && null !== e) for (const t of ["status", "statusCode"]) if (t in e) {
              const r = e[t];
              if ("number" == typeof r && Number.isFinite(r)) return r;
            }
          }(t);
        if (!(r === se.C.ResourceExhausted || r === se.C.Unavailable || 429 === n || 503 === n)) return;
        const s = be(t).find(e => e.includes("agent_store_backend_throttled"));
        return {
          retryAfterMs: Ie(t) ?? 1e3,
          scope: void 0 !== s ? _e({
            haystack: s,
            key: "scope"
          }) ?? "" : "",
          storeId: void 0 !== s ? _e({
            haystack: s,
            key: "store_id"
          }) ?? "" : ""
        };
      }
      function Me(e) {
        return !!ie(e, se.C.FailedPrecondition) && be(e).some(e => e.includes("agent_store_dir_not_empty"));
      }
      const Je = new Set([se.C.Unavailable, se.C.ResourceExhausted, se.C.Internal, se.C.DeadlineExceeded]),
        Oe = new Set(["ECONNREFUSED", "ECONNRESET", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ENOTFOUND", "EPIPE", "EAI_AGAIN", "ETIMEDOUT", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_HEADERS_TIMEOUT", "UND_ERR_SOCKET"]),
        Be = ["connection reset", "fetch failed", "network error", "other side closed", "socket hang up"];
      function De(e) {
        const t = ue(e);
        if (qe(t) || we(t)) return !1;
        if (de(t)) return !1;
        if (function (e) {
          const t = oe(e);
          if (t === se.C.Unauthenticated || t === se.C.PermissionDenied) return !0;
          if ("object" != typeof e || null === e) return !1;
          if ("status" in e) {
            const t = e.status;
            if (401 === t || 403 === t) return !0;
          }
          return !1;
        }(t)) return !1;
        const r = oe(t);
        return void 0 !== r ? !!Je.has(r) || r === se.C.Unknown && (Ne(t) || Fe(t)) : Ne(t) || Fe(t);
      }
      function qe(e) {
        const t = ue(e);
        return t instanceof Error && "AbortError" === t.name || oe(e) === se.C.Canceled;
      }
      function Ne(e) {
        for (const t of Ue(e)) {
          const e = Le(t, "status") ?? Le(t, "statusCode");
          if (429 === e || void 0 !== e && e >= 500 && e < 600) return !0;
        }
        return !1;
      }
      function Fe(e) {
        for (const t of Ue(e)) {
          if (!(t instanceof Error) || "AbortError" === t.name) continue;
          const e = $e(t);
          if (void 0 !== e && Oe.has(e)) return !0;
          const r = t.message.toLowerCase();
          if (Be.some(e => r.includes(e))) return !0;
        }
        return !1;
      }
      function* Ue(e) {
        const t = new Set(),
          r = [e];
        for (; r.length > 0;) {
          const e = r.pop();
          if (void 0 !== e && !t.has(e) && (t.add(e), yield e, "object" == typeof e && null !== e && ("cause" in e && void 0 !== e.cause && r.push(e.cause), e instanceof AggregateError))) for (const t of e.errors) r.push(t);
        }
      }
      function Le(e, t) {
        if ("object" != typeof e || null === e) return;
        let r;
        if ("status" === t && "status" in e) r = e.status;else {
          if ("statusCode" !== t || !("statusCode" in e)) return;
          r = e.statusCode;
        }
        return "number" == typeof r && Number.isFinite(r) ? r : void 0;
      }
      function $e(e) {
        if (!("code" in e)) return;
        const t = e.code;
        return "string" == typeof t ? t : void 0;
      }
      function je(e) {
        if ("number" == typeof e && "string" == typeof se.C[e]) return e;
        if ("string" == typeof e && 0 !== e.length) for (const t of Object.values(se.C)) if ("number" == typeof t && se.C[t] === e) return t;
      }
      function Ge(e) {
        const t = e?.trim();
        return void 0 === t || 0 === t.length ? "" : t.startsWith('"') && t.endsWith('"') ? t.slice(1, -1) : t;
      }
      function ze(e) {
        return Ge(e).toLowerCase();
      }
      const We = "background-composer",
        He = "rpc_service";
      function Ke(e) {
        return !0 === e ? "agent-store" : We;
      }
      const Ve = "x-agent-store-token",
        Ye = 1e4;
      function Qe(e = We) {
        return "agent-store" === e ? j : te;
      }
      const Xe = 6e4,
        Ze = 18e5,
        et = 864e5;