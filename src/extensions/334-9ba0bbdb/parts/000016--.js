function $({
      relPath: e,
      listedDir: t,
      removed: i
    }) {
      for (const s of i) if (e !== s && e.startsWith(`${s}/`)) return t !== s && !t.startsWith(`${s}/`);
      return !1;
    }
    function U({
      files: e,
      relPath: t,
      tombstones: i,
      listingComplete: s,
      removedSubdirs: n,
      tombstoneWatermarkMs: r,
      tombstoneFloorMs: o,
      version: a,
      notModified: d
    }) {
      if (!0 === d) throw new Error("adaptFlatAgentStoreList: a notModified answer is not a listing");
      const l = function (e) {
          if ("" === e) return "";
          return v(e);
        }(t),
        c = function (e) {
          if (0 === e.length) return "";
          return `${e.replace(/\/$/, "")}/`;
        }(l),
        h = new Set(),
        u = [];
      let m = 0;
      const f = new Set();
      for (const e of n ?? []) try {
        f.add(v(e));
      } catch {
        m += 1;
      }
      for (const t of e) {
        let e;
        try {
          e = v(t.relPath);
        } catch {
          m += 1;
          continue;
        }
        W({
          prefix: c,
          relObjectPath: e,
          subdirs: h
        }), e.startsWith(c) && ($({
          relPath: e,
          listedDir: l,
          removed: f
        }) || u.push({
          ...t,
          relPath: e
        }));
      }
      for (const e of f) h.delete(e);
      return {
        files: u.sort((e, t) => e.relPath.localeCompare(t.relPath)),
        subdirs: [...h].sort(),
        ...(void 0 !== i ? {
          tombstones: i
        } : {}),
        ...(void 0 !== s ? {
          listingComplete: s
        } : {}),
        ...(f.size > 0 ? {
          removedSubdirs: [...f].sort()
        } : {}),
        ...(void 0 !== r ? {
          tombstoneWatermarkMs: r
        } : {}),
        ...(void 0 !== o ? {
          tombstoneFloorMs: o
        } : {}),
        ...(void 0 !== a && "" !== a ? {
          version: a
        } : {}),
        skippedUnsafeEntries: m
      };
    }
    function W({
      prefix: e,
      relObjectPath: t,
      subdirs: i
    }) {
      if (!t.startsWith(e)) return;
      const s = t.slice(e.length),
        n = s.indexOf("/");
      n > 0 && i.add(`${e}${s.slice(0, n)}`);
    }
    var z = i(13342);
    const q = {
      typeName: "aiserver.v1.AgentStoreService",
      methods: {
        listAgentStores: {
          name: "ListAgentStores",
          I: r.vz,
          O: r.xL,
          kind: z.MethodKind.Unary
        },
        listAgentStoreEntries: {
          name: "ListAgentStoreEntries",
          I: r.uH,
          O: r.i1,
          kind: z.MethodKind.Unary
        },
        readAgentStoreFile: {
          name: "ReadAgentStoreFile",
          I: r.uj,
          O: r.Em,
          kind: z.MethodKind.Unary
        },
        writeAgentStoreDocument: {
          name: "WriteAgentStoreDocument",
          I: r.Hr,
          O: r._I,
          kind: z.MethodKind.Unary
        },
        setAgentStoreDocumentVisibility: {
          name: "SetAgentStoreDocumentVisibility",
          I: r.V8,
          O: r.ph,
          kind: z.MethodKind.Unary
        },
        mintAgentStoreToken: {
          name: "MintAgentStoreToken",
          I: r.dy,
          O: r.Nj,
          kind: z.MethodKind.Unary
        },
        listAgentStoreFiles: {
          name: "ListAgentStoreFiles",
          I: r.JN,
          O: r.NS,
          kind: z.MethodKind.Unary
        },
        listAgentStoreDirectory: {
          name: "ListAgentStoreDirectory",
          I: r.zc,
          O: r.p0,
          kind: z.MethodKind.Unary
        },
        checkAgentStoreVersions: {
          name: "CheckAgentStoreVersions",
          I: r.rX,
          O: r.X8,
          kind: z.MethodKind.Unary
        },
        presignAgentStoreReads: {
          name: "PresignAgentStoreReads",
          I: r.xN,
          O: r.tK,
          kind: z.MethodKind.Unary
        },
        presignAgentStoreWrites: {
          name: "PresignAgentStoreWrites",
          I: r.WJ,
          O: r.GL,
          kind: z.MethodKind.Unary
        },
        completeAgentStoreMultipartWrites: {
          name: "CompleteAgentStoreMultipartWrites",
          I: r.bB,
          O: r.t3,
          kind: z.MethodKind.Unary
        },
        abortAgentStoreMultipartWrites: {
          name: "AbortAgentStoreMultipartWrites",
          I: r.mr,
          O: r.U4,
          kind: z.MethodKind.Unary
        },
        acquireAgentStoreFileLock: {
          name: "AcquireAgentStoreFileLock",
          I: r.rd,
          O: r.N5,
          kind: z.MethodKind.Unary
        },
        renewAgentStoreFileLock: {
          name: "RenewAgentStoreFileLock",
          I: r.a1,
          O: r.aZ,
          kind: z.MethodKind.Unary
        },
        releaseAgentStoreFileLock: {
          name: "ReleaseAgentStoreFileLock",
          I: r.sc,
          O: r.qZ,
          kind: z.MethodKind.Unary
        },
        getAgentStoreFileLock: {
          name: "GetAgentStoreFileLock",
          I: r.bH,
          O: r.Hm,
          kind: z.MethodKind.Unary
        },
        deleteAgentStoreFiles: {
          name: "DeleteAgentStoreFiles",
          I: r.uM,
          O: r.OM,
          kind: z.MethodKind.Unary
        },
        rmdirAgentStore: {
          name: "RmdirAgentStore",
          I: r.q5,
          O: r.q$,
          kind: z.MethodKind.Unary
        },
        undeleteAgentStoreFiles: {
          name: "UndeleteAgentStoreFiles",
          I: r.FF,
          O: r.xQ,
          kind: z.MethodKind.Unary
        },
        listAgentStoreTombstones: {
          name: "ListAgentStoreTombstones",
          I: r.I1,
          O: r.aU,
          kind: z.MethodKind.Unary
        },
        shareAgentStore: {
          name: "ShareAgentStore",
          I: r.FT,
          O: r.fp,
          kind: z.MethodKind.Unary
        },
        unshareAgentStore: {
          name: "UnshareAgentStore",
          I: r.Og,
          O: r.Qv,
          kind: z.MethodKind.Unary
        },
        listSharedAgentStores: {
          name: "ListSharedAgentStores",
          I: r.WQ,
          O: r.op,
          kind: z.MethodKind.Unary
        }
      }
    };
    var K = i(31791),
      j = i(59844),
      H = i(16090),
      G = i(98106),
      V = i(67918);
    function J(e) {
      return e instanceof X ? e.connectCode : e instanceof H.T ? e.code : "object" == typeof e && null !== e && "code" in e ? De(e.code) : void 0;
    }
    function Q(e, t) {
      return J(e) === t;
    }
    class X extends Error {
      constructor(e) {
        const t = le(e.cause);
        super(t.length > 0 ? t : "Agent store mint failed", {
          cause: e.cause
        }), this.name = "AgentStoreMintFailedError", this.cause = e.cause, this.connectCode = function (e) {
          if (e instanceof H.T) return e.code;
          if ("object" != typeof e || null === e || !("code" in e)) return;
          return De(e.code);
        }(e.cause), this.retryAfterMs = e.retryAfterMs, this.attempts = e.attempts;
      }
    }
    function Y(e) {
      return e instanceof X;
    }
    function Z(e) {
      const t = new Set();
      let i = e;
      for (; null != i && !t.has(i);) {
        if (Y(i)) return !0;
        if (t.add(i), "object" != typeof i || !("cause" in i)) return !1;
        i = i.cause;
      }
      return !1;
    }
    function ee(e) {
      return e instanceof X ? e.cause : e;
    }
    function te(e) {
      const t = J(e);
      return t === G.C.InvalidArgument || t === G.C.NotFound || t === G.C.FailedPrecondition;
    }
    function ie(e) {
      if (function (e) {
        for (const t of ae(e)) if (t instanceof H.T && t.findDetails(V.vj).some(e => se.has(e.error))) return !0;
        return !1;
      }(e) || function (e) {
        for (const t of ae(e)) for (const e of he(t)) {
          const t = e.toLowerCase();
          if (ne.some(e => t.includes(e))) return !0;
        }
        return !1;
      }(e)) return !1;
      for (const t of ae(e)) {
        if (t instanceof o) return !0;
        if (de(t)) return !0;
        const e = J(t);
        if (e === G.C.Unauthenticated || e === G.C.PermissionDenied) return !0;
      }
      return !1;
    }
    const se = new Set([V.yM.NOT_LOGGED_IN, V.yM.INVALID_AUTH_ID, V.yM.AUTH_TOKEN_NOT_FOUND, V.yM.AUTH_TOKEN_EXPIRED]),
      ne = ["private worker is not connected", "private worker does not match the authenticated caller", "background composer is not live for private worker agent-store minting", "private worker is not assigned to this background composer"],
      re = new Set(["Agent store not found.", "Background composer not found."]);
    function oe(e) {
      return J(e) === G.C.NotFound && ae(e).some(e => {
        if ("object" != typeof e || null === e) return !1;
        if ("rawMessage" in e && "string" == typeof e.rawMessage && re.has(e.rawMessage)) return !0;
        const t = "details" in e ? e.details : void 0;
        return Array.isArray(t) && t.some(e => re.has(function (e) {
          if ("object" != typeof e || null === e) return "";
          if (e instanceof V.vj) return e.details?.detail ?? "";
          if ("type" in e && e.type === V.vj.typeName) {
            const t = "value" in e ? function (e) {
              if (e instanceof Uint8Array) return e;
              if ("object" != typeof e || null === e) return;
              const t = "data" in e && Array.isArray(e.data) ? e.data : e;
              if ("object" != typeof t || null === t) return;
              const i = Object.values(t);
              return i.length > 0 && i.every(e => "number" == typeof e) ? Uint8Array.from(i) : void 0;
            }(e.value) : void 0;
            if (void 0 !== t) try {
              return V.vj.fromBinary(t).details?.detail ?? "";
            } catch {}
            const i = "debug" in e ? e.debug : void 0,
              s = "object" == typeof i && null !== i && "details" in i ? i.details : void 0;
            return "object" == typeof s && null !== s && "detail" in s && "string" == typeof s.detail ? s.detail : "";
          }
          if ("getType" in e && "function" == typeof e.getType && "details" in e) {
            const t = e.details;
            if (e.getType().typeName === V.vj.typeName && "object" == typeof t && null !== t && "detail" in t && "string" == typeof t.detail) return t.detail;
          }
          return "";
        }(e)));
      });
    }
    function ae(e) {
      const t = [],
        i = new Set();
      let s = e;
      for (; null != s && "object" == typeof s && !i.has(s);) i.add(s), t.push(s), s = "cause" in s ? s.cause : void 0;
      return t;
    }
    function de(e) {
      if (!function (e) {
        const t = e.toLowerCase();
        return t.includes("agent store sync is not enabled") || t.includes("agent store sync is not available in legacy privacy mode") || t.includes("private worker agent-store sync is not enabled");
      }(le(e))) return !1;
      const t = J(e);
      return void 0 === t || t === G.C.InvalidArgument || t === G.C.PermissionDenied;
    }
    function le(e) {
      return e instanceof Error ? e.message : "string" == typeof e ? e : "";
    }
    function ce(e) {
      const t = `${e.key}=`,
        i = e.haystack.indexOf(t);
      if (i < 0) return;
      const s = e.haystack.slice(i + t.length),
        n = s.search(/\s/),
        r = (n < 0 ? s : s.slice(0, n)).trim();
      return r.length > 0 ? r : void 0;
    }
    function he(e) {
      const t = [],
        i = le(e);
      if (i.length > 0 && t.push(i), e instanceof H.T) for (const i of e.findDetails(V.vj)) {
        const e = i.details?.detail;
        "string" == typeof e && e.length > 0 && t.push(e);
        const s = i.details?.title;
        "string" == typeof s && s.length > 0 && t.push(s);
      }
      return t;
    }
    function ue(e) {
      const t = e.trim();
      return "Error" === t || "[failed_precondition] Error" === t || /^\[[^\]]+\] Error$/.test(t);
    }
    function me(e) {
      const t = e.indexOf(". marker=");
      if (t > 0) return e.slice(0, t + 1).trim();
      const i = e.indexOf(" marker=");
      return i > 0 ? e.slice(0, i).trim() : e;
    }
    function fe(e, t) {
      const i = ee(e),
        s = le(i).trim();
      if (s.length > 0 && !ue(s)) return me(s);
      if (i instanceof H.T) {
        const e = i.rawMessage.trim();
        if (e.length > 0 && !ue(e)) return me(e);
        for (const e of i.findDetails(V.vj)) {
          const t = e.details?.title?.trim();
          if (void 0 !== t && t.length > 0 && !ue(t)) return me(t);
          const i = e.details?.detail?.trim();
          if (void 0 !== i && i.length > 0 && !ue(i)) return me(i);
        }
      }
      return t;
    }
    function pe(e) {
      const t = ee(e);
      if (!Q(t, G.C.FailedPrecondition) && !Q(t, G.C.InvalidArgument)) return;
      const i = he(t).find(e => e.includes("agent_store_quota_exceeded"));
      if (void 0 === i) return;
      const s = ce({
          haystack: i,
          key: "limit_bytes"
        }),
        n = ce({
          haystack: i,
          key: "usage_bytes"
        });
      return {
        scopeKind: ce({
          haystack: i,
          key: "scope"
        }) ?? "store",
        resource: ce({
          haystack: i,
          key: "resource"
        }) ?? "storage_bytes",
        limitBytes: void 0 !== s ? Number(s) : 0,
        usageBytes: void 0 !== n ? Number(n) : 0,
        storeId: ce({
          haystack: i,
          key: "store_id"
        }) ?? ""
      };
    }
    function ge(e) {
      const t = ve(e, "Retry-After");
      if (void 0 === t) return;
      const i = Number.parseInt(t.trim(), 10);
      return !Number.isFinite(i) || i < 0 ? void 0 : 1e3 * i;
    }
    function ye(e) {
      const t = ve(e, "x-cursor-agent-store-retry-after-ms");
      if (void 0 === t) return;
      const i = Number.parseInt(t.trim(), 10);
      return !Number.isFinite(i) || i < 0 ? void 0 : i;
    }
    function ve(e, t) {
      for (const i of ae(e)) {
        const e = Me(i, t);
        if (void 0 !== e) return e;
      }
    }
    function Me(e, t) {
      if (e instanceof H.T) {
        const i = e.metadata.get(t);
        if (null !== i && i.length > 0) return i;
      }
      if ("object" != typeof e || null === e || !("metadata" in e)) return;
      const i = e.metadata;
      if (i instanceof Headers) {
        const e = i.get(t);
        if (null !== e && e.length > 0) return e;
      }
    }
    function Se(e) {
      if (de(e)) return ge(e);
    }
    function we(e) {
      const t = ee(e),
        i = J(t),
        s = function (e) {
          if ("object" == typeof e && null !== e) for (const t of ["status", "statusCode"]) if (t in e) {
            const i = e[t];
            if ("number" == typeof i && Number.isFinite(i)) return i;
          }
        }(t);
      if (!(i === G.C.ResourceExhausted || i === G.C.Unavailable || 429 === s || 503 === s)) return;
      const n = he(t).find(e => e.includes("agent_store_backend_throttled"));
      return {
        retryAfterMs: ge(t) ?? 1e3,
        scope: void 0 !== n ? ce({
          haystack: n,
          key: "scope"
        }) ?? "" : "",
        storeId: void 0 !== n ? ce({
          haystack: n,
          key: "store_id"
        }) ?? "" : ""
      };
    }
    function Pe(e) {
      return !!Q(e, G.C.FailedPrecondition) && he(e).some(e => e.includes("agent_store_dir_not_empty"));
    }
    const be = new Set([G.C.Unavailable, G.C.ResourceExhausted, G.C.Internal, G.C.DeadlineExceeded]),
      Re = new Set(["ECONNREFUSED", "ECONNRESET", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ENOTFOUND", "EPIPE", "EAI_AGAIN", "ETIMEDOUT", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_HEADERS_TIMEOUT", "UND_ERR_SOCKET"]),
      ke = ["connection reset", "fetch failed", "network error", "other side closed", "socket hang up"];
    function Ie(e) {
      const t = ee(e);
      if (_e(t) || de(t)) return !1;
      if (te(t)) return !1;
      if (function (e) {
        const t = J(e);
        if (t === G.C.Unauthenticated || t === G.C.PermissionDenied) return !0;
        if ("object" != typeof e || null === e) return !1;
        if ("status" in e) {
          const t = e.status;
          if (401 === t || 403 === t) return !0;
        }
        return !1;
      }(t)) return !1;
      const i = J(t);
      return void 0 !== i ? !!be.has(i) || i === G.C.Unknown && (Ee(t) || Ce(t)) : Ee(t) || Ce(t);
    }
    function _e(e) {
      const t = ee(e);
      return t instanceof Error && "AbortError" === t.name || J(e) === G.C.Canceled;
    }
    function Ee(e) {
      for (const t of xe(e)) {
        const e = Ae(t, "status") ?? Ae(t, "statusCode");
        if (429 === e || void 0 !== e && e >= 500 && e < 600) return !0;
      }
      return !1;
    }
    function Ce(e) {
      for (const t of xe(e)) {
        if (!(t instanceof Error) || "AbortError" === t.name) continue;
        const e = Te(t);
        if (void 0 !== e && Re.has(e)) return !0;
        const i = t.message.toLowerCase();
        if (ke.some(e => i.includes(e))) return !0;
      }
      return !1;
    }
    function* xe(e) {
      const t = new Set(),
        i = [e];
      for (; i.length > 0;) {
        const e = i.pop();
        if (void 0 !== e && !t.has(e) && (t.add(e), yield e, "object" == typeof e && null !== e && ("cause" in e && void 0 !== e.cause && i.push(e.cause), e instanceof AggregateError))) for (const t of e.errors) i.push(t);
      }
    }
    function Ae(e, t) {
      if ("object" != typeof e || null === e) return;
      let i;
      if ("status" === t && "status" in e) i = e.status;else {
        if ("statusCode" !== t || !("statusCode" in e)) return;
        i = e.statusCode;
      }
      return "number" == typeof i && Number.isFinite(i) ? i : void 0;
    }
    function Te(e) {
      if (!("code" in e)) return;
      const t = e.code;
      return "string" == typeof t ? t : void 0;
    }
    function De(e) {
      if ("number" == typeof e && "string" == typeof G.C[e]) return e;
      if ("string" == typeof e && 0 !== e.length) for (const t of Object.values(G.C)) if ("number" == typeof t && G.C[t] === e) return t;
    }
    function Fe(e) {
      const t = e?.trim();
      return void 0 === t || 0 === t.length ? "" : t.startsWith('"') && t.endsWith('"') ? t.slice(1, -1) : t;
    }
    function Ne(e) {
      return Fe(e).toLowerCase();
    }
    const Le = "background-composer",
      Oe = "rpc_service";
    function Be(e) {
      return !0 === e ? "agent-store" : Le;
    }
    const $e = "x-agent-store-token",
      Ue = 1e4;
    function We(e = Le) {
      return "agent-store" === e ? q : K._;
    }
    const ze = 6e4,
      qe = 18e5,
      Ke = 864e5;