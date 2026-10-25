function Gs(e, t, i) {
      return void 0 === i ? {
        outcome: e,
        reason: t
      } : {
        outcome: e,
        reason: t,
        syncState: i
      };
    }
    function Vs(e) {
      if (e instanceof X) return Vs(e.cause);
      if (de(e)) return "mint-sync-disabled";
      if (e instanceof is && "unsupported_schema_version" === e.code) return "index-schema-unsupported";
      if (e instanceof Ut) switch (e.code) {
        case "foreign_identity_lock":
          return "lock-foreign-identity";
        case "invalid_lockfile":
          return "lock-unreadable";
        case "missing_identity":
          return "lock-identity-missing";
      }
      if (e instanceof bt.y$) return Hs[e.code];
      if (e instanceof p) return "unsafe-relative-path";
      if (void 0 !== pe(e)) return "quota-exceeded";
      if (void 0 !== we(e)) return "backend-throttled";
      if (e instanceof o) return "mint-unauthorized";
      const t = J(e);
      return t === G.C.Unauthenticated || t === G.C.PermissionDenied ? "mint-unauthorized" : t === G.C.NotFound ? "mint-not-found" : "ENOSPC" === function (e) {
        if ("object" != typeof e || null === e || !("code" in e)) return;
        const t = e.code;
        return "string" == typeof t ? t : void 0;
      }(e) ? "disk-full" : "other";
    }
    class Js {
      constructor(e) {
        if (this.inner = e.inner, this.target = e.target, "direct" === this.target.kind) {
          const e = this.inner.completeMultipartWrites;
          void 0 !== e && (this.completeMultipartWrites = t => e.call(this.inner, this.rewriteWriteMutation(t)));
          const t = this.inner.abortMultipartWrites;
          void 0 !== t && (this.abortMultipartWrites = e => t.call(this.inner, this.rewriteWriteMutation(e)));
          const i = this.inner.rmdir;
          void 0 !== i && (this.rmdir = e => i.call(this.inner, this.rewriteWriteMutation(e)));
        }
      }
      getResolvedStoreId(e) {
        return "share" === this.target.kind ? this.inner.getResolvedStoreId?.({
          agentId: this.target.shareId,
          shareId: this.target.shareId
        }) : this.inner.getResolvedStoreId?.({
          agentId: this.target.agentId
        });
      }
      countStoreIdMoves(e) {
        return this.inner.countStoreIdMoves?.("share" === this.target.kind ? {
          agentId: this.target.shareId,
          shareId: this.target.shareId
        } : {
          agentId: this.target.agentId
        });
      }
      pinStoreId(e, t) {
        this.inner.pinStoreId?.("share" === this.target.kind ? {
          agentId: this.target.shareId,
          shareId: this.target.shareId
        } : {
          agentId: this.target.agentId
        }, t);
      }
      async resolveStoreId(e) {
        return await this.inner.resolveStoreId?.(this.rewriteRead(e));
      }
      async listFiles(e) {
        return await this.inner.listFiles(this.rewriteRead(e));
      }
      async presignReads(e) {
        return await this.inner.presignReads(this.rewriteRead(e));
      }
      async presignWrites(e) {
        if ("share" === this.target.kind) throw new Error("MountScopedAgentStoreClient: presignWrites is not supported on share mounts.");
        return await this.inner.presignWrites(this.rewriteWriteMutation(e));
      }
      async deleteFiles(e) {
        if ("share" === this.target.kind) throw new Error("MountScopedAgentStoreClient: deleteFiles is not supported on share mounts.");
        const t = this.inner.deleteFiles?.bind(this.inner);
        if (void 0 === t) throw new Error("MountScopedAgentStoreClient: inner client does not support deleteFiles");
        return await t(this.rewriteWriteMutation(e));
      }
      invalidateListCache(e) {
        "share" !== this.target.kind ? this.inner.invalidateListCache?.({
          ...e,
          agentId: this.target.agentId
        }) : this.inner.invalidateListCache?.({
          agentId: this.target.shareId,
          shareId: this.target.shareId
        });
      }
      versionProbeTarget(e) {
        return "share" === this.target.kind ? this.inner.versionProbeTarget?.({
          agentId: this.target.shareId,
          shareId: this.target.shareId
        }) : this.inner.versionProbeTarget?.({
          agentId: this.target.agentId
        });
      }
      rewriteRead(e) {
        if ("share" === this.target.kind) return {
          ...e,
          agentId: this.target.shareId,
          shareId: this.target.shareId
        };
        return {
          ...e,
          agentId: this.target.agentId,
          ...(void 0 !== this.target.sourceKind ? {
            mintSourceKind: this.target.sourceKind
          } : {})
        };
      }
      rewriteWriteMutation(e) {
        if ("share" === this.target.kind) throw new Error("MountScopedAgentStoreClient: write mutations are not supported on share mounts.");
        return {
          ...e,
          agentId: this.target.agentId,
          ...(void 0 !== this.target.sourceKind ? {
            mintSourceKind: this.target.sourceKind
          } : {})
        };
      }
    }
    class Qs extends Error {
      constructor(e) {
        super(e.message), this.name = "PresignedUrlRejectedError", this.code = e.code, this.url = e.url;
      }
    }
    function Xs(e) {
      if (dn(e), "https:" !== e.protocol) throw new Qs({
        code: "scheme_not_allowed",
        message: `Refused presigned URL with non-https scheme: ${e.protocol}`,
        url: ln(e)
      });
      const t = un(e.hostname);
      if (function (e) {
        if (0 === e.length) return !0;
        if (hn(e)) return !0;
        if (mn(e)) return fn(e);
        if (function (e) {
          return e.includes(":");
        }(e)) return function (e) {
          const t = e.toLowerCase();
          if ("::" === t || "::1" === t) return !0;
          const i = function (e) {
            const t = e.match(/^(?:0:0:0:0:0|::):?ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/i);
            if (t) return t[1];
            if (e.startsWith("::ffff:")) {
              const t = e.slice(7);
              if (mn(t)) return t;
              const i = t.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/i);
              if (i) {
                const e = Number.parseInt(i[1], 16),
                  t = Number.parseInt(i[2], 16);
                if (Number.isFinite(e) && Number.isFinite(t) && e >= 0 && e <= 65535 && t >= 0 && t <= 65535) return `${e >> 8 & 255}.${255 & e}.${t >> 8 & 255}.${255 & t}`;
              }
            }
            return;
          }(t);
          if (void 0 !== i) return fn(i);
          if (t.startsWith("fc") || t.startsWith("fd")) return !0;
          if (t.startsWith("fe8") || t.startsWith("fe9")) return !0;
          if (t.startsWith("fea") || t.startsWith("feb")) return !0;
          if (t.startsWith("ff")) return !0;
          return !1;
        }(e);
        return !1;
      }(t)) throw new Qs({
        code: "private_host_not_allowed",
        message: `Refused https presigned URL with private/internal host: ${t}`,
        url: ln(e)
      });
      if (!Ys(t)) throw new Qs({
        code: "host_not_allowed",
        message: `Refused presigned URL whose host is not an AWS S3 endpoint: ${t}`,
        url: ln(e)
      });
    }
    function Ys(e) {
      const t = e.toLowerCase();
      if ("amazonaws.com" !== t && !t.endsWith(".amazonaws.com")) return !1;
      return t.split(".").some(e => Zs.has(e));
    }
    const Zs = new Set(["s3", "s3-accelerate", "s3-fips"]);
    function en(e) {
      const t = new Set(e.map(e => e.toLowerCase()));
      return e => {
        if (Xs(e), !t.has(e.hostname.toLowerCase())) throw new Qs({
          code: "host_not_allowed",
          message: `Refused presigned URL whose host is not in the allowlist: ${e.hostname}`,
          url: ln(e)
        });
      };
    }
    const tn = ["agent-stores.s3.us-east-1.amazonaws.com", "agent-stores.s3.amazonaws.com"],
      sn = ["agent-stores-928182716709-us-west-2-an.s3.us-west-2.amazonaws.com", "agent-stores-928182716709-us-west-2-an.s3.amazonaws.com"];
    function nn() {
      return en(tn);
    }
    function rn(e) {
      const t = e.trim();
      return "" !== t && (t.includes("localhost") || t.includes("lclhst.build"));
    }
    function on(e) {
      return rn(e) ? function () {
        const e = nn();
        return t => {
          dn(t);
          const i = un(t.hostname);
          "http:" === t.protocol && hn(i) || e(t);
        };
      }() : function (e) {
        try {
          const t = new URL(e).hostname.toLowerCase();
          return "playground.cursor.sh" === t || t.endsWith(".playground.cursor.sh");
        } catch {
          return !1;
        }
      }(e) ? en(sn) : nn();
    }
    function an(e) {
      dn(e);
      const t = un(e.hostname);
      "http:" === e.protocol && hn(t) || Xs(e);
    }
    function dn(e) {
      if ("" !== e.username || "" !== e.password) throw new Qs({
        code: "userinfo_not_allowed",
        message: "Refused presigned URL with embedded userinfo",
        url: ln(e)
      });
    }
    function ln(e) {
      try {
        const t = "string" == typeof e ? new URL(e) : e;
        return `${t.protocol}//${t.host}${t.pathname}`;
      } catch {
        return "<unparseable-presigned-url>";
      }
    }
    function cn(e) {
      let t;
      try {
        t = new URL(e.rawUrl);
      } catch {
        throw new Error(`Refusing unparseable presigned URL for ${e.relPath}`);
      }
      try {
        e.validatePresignedUrl(t);
      } catch (t) {
        throw new Error(`Refusing presigned URL for ${e.relPath}: ${t instanceof Error ? t.message : String(t)}`, {
          cause: t instanceof Error ? t : void 0
        });
      }
    }
    function hn(e) {
      const t = e.toLowerCase();
      return "localhost" === t || "ip6-localhost" === t || "127.0.0.1" === t || "::1" === t || "0:0:0:0:0:0:0:1" === t;
    }
    function un(e) {
      return e.startsWith("[") && e.endsWith("]") ? e.slice(1, -1) : e;
    }
    function mn(e) {
      const t = e.split(".");
      return 4 === t.length && t.every(e => {
        if (0 === e.length || e.length > 3) return !1;
        if (!/^\d+$/.test(e)) return !1;
        const t = Number(e);
        return Number.isInteger(t) && t >= 0 && t <= 255;
      });
    }
    function fn(e) {
      const [t, i] = e.split(".").map(Number);
      return void 0 === t || void 0 === i || 0 === t || 10 === t || 127 === t || 169 === t && 254 === i || 172 === t && i >= 16 && i <= 31 || 192 === t && 168 === i || 100 === t && i >= 64 && i <= 127 || t >= 224 && t <= 239 || t >= 240;
    }
    async function pn(e) {
      const t = e.runPresign ?? (async e => e()),
        i = e.runS3 ?? (async e => e()),
        [s] = await t(() => e.client.presignReads({
          agentId: e.agentId,
          relPaths: [e.relPath],
          signal: e.signal
        }));
      if (void 0 === s) throw new Error(`agent-store baseline probe returned no read for ${e.relPath}`);
      let n, r;
      try {
        n = v(e.relPath), r = v(s.relPath);
      } catch (t) {
        throw new Error(`agent-store baseline probe relPath mismatch for ${e.relPath}: ${t instanceof Error ? t.message : String(t)}`);
      }
      if (r !== n) throw new Error(`agent-store baseline probe relPath mismatch for ${e.relPath} (got ${s.relPath})`);
      cn({
        rawUrl: s.url,
        relPath: e.relPath,
        validatePresignedUrl: e.validatePresignedUrl
      });
      const o = async t => e.fetchImpl(s.url, {
        redirect: "error",
        ...(void 0 !== e.signal ? {
          signal: e.signal
        } : {}),
        ...(t ? {
          headers: {
            Range: "bytes=0-0"
          }
        } : {})
      });
      let a = await i(() => o(!0));
      416 === a.status && (await a.body?.cancel(), a = await i(() => o(!1)));
      try {
        if (404 === a.status) return {
          kind: "absent"
        };
        if (200 !== a.status && 206 !== a.status) throw new Error(`agent-store baseline probe failed for ${e.relPath}: ${a.status}`);
        const t = Ne(a.headers.get("etag") ?? void 0);
        if (0 === t.length) throw new Error(`agent-store baseline probe for ${e.relPath} returned no usable etag`);
        return {
          kind: "exists",
          etag: t
        };
      } finally {
        await a.body?.cancel();
      }
    }
    var gn = i(77598);
    const yn = "path-sync-requests";
    function vn(e) {
      return f.join(f.dirname(f.resolve(e)), ".sync", yn);
    }
    function Mn(e, t) {
      return f.join(e, `${t}.json`);
    }
    function Sn(e) {
      const t = [],
        i = new Set();
      for (const s of e) {
        let e;
        try {
          e = v(s);
        } catch {
          return;
        }
        i.has(e) || (i.add(e), t.push(e));
      }
      return t;
    }
    async function wn(e) {
      const t = Sn(e.relPaths);
      if (void 0 === t || 0 === t.length) return;
      const i = vn(e.filesDir);
      try {
        (0, bt.Ew)(i);
      } catch {
        return;
      }
      const s = (0, gn.randomBytes)(16).toString("hex"),
        n = {
          v: 1,
          id: s,
          relPaths: t,
          createdAtMs: (e.now ?? Date.now)(),
          kind: e.kind ?? "push"
        },
        r = Mn(i, s);
      try {
        await Tt(r, `${JSON.stringify(n)}\n`, 384);
      } catch {
        return;
      }
      return s;
    }
    function Pn(e) {
      let t;
      try {
        t = JSON.parse(e);
      } catch {
        return;
      }
      if ("object" != typeof t || null === t) return;
      const i = t;
      if (1 !== i.v) return;
      if ("string" != typeof i.id || 0 === i.id.length) return;
      if (!Array.isArray(i.relPaths)) return;
      if ("number" != typeof i.createdAtMs || !Number.isFinite(i.createdAtMs)) return;
      const s = Sn(i.relPaths.filter(e => "string" == typeof e));
      return void 0 !== s && 0 !== s.length ? {
        v: 1,
        id: i.id,
        relPaths: s,
        createdAtMs: i.createdAtMs,
        kind: "pull" === i.kind ? "pull" : "push"
      } : void 0;
    }
    function bn(e) {
      const t = vn(e.filesDir);
      let i;
      try {
        i = u.readdirSync(t);
      } catch {
        return [];
      }
      const s = (e.now ?? Date.now)(),
        n = e.staleMs ?? 6e4,
        r = [];
      for (const e of i) {
        if (!e.endsWith(".json")) continue;
        const i = f.join(t, e);
        let o, a;
        try {
          o = u.lstatSync(i);
        } catch {
          continue;
        }
        if (o.isSymbolicLink() || !o.isFile()) {
          try {
            u.unlinkSync(i);
          } catch {}
          continue;
        }
        try {
          a = u.readFileSync(i, "utf8");
        } catch {
          continue;
        }
        const d = Pn(a);
        if (void 0 !== d) {
          if (s - d.createdAtMs > n) try {
            u.unlinkSync(i);
          } catch {} else r.push(d);
        } else try {
          u.unlinkSync(i);
        } catch {}
      }
      return r;
    }
    function Rn(e) {
      const t = Mn(vn(e.filesDir), e.requestId);
      let i, s;
      try {
        i = u.lstatSync(t);
      } catch (e) {
        return "object" == typeof e && null !== e && "code" in e && "ENOENT" === e.code ? "acked" : "pending";
      }
      if (i.isSymbolicLink() || !i.isFile()) {
        try {
          u.unlinkSync(t);
        } catch {}
        return "stale";
      }
      try {
        s = u.readFileSync(t, "utf8");
      } catch {
        return "pending";
      }
      const n = Pn(s);
      if (void 0 === n) {
        try {
          u.unlinkSync(t);
        } catch {}
        return "stale";
      }
      const r = (e.now ?? Date.now)(),
        o = e.staleMs ?? 6e4;
      if (r - n.createdAtMs > o) {
        try {
          u.unlinkSync(t);
        } catch {}
        return "stale";
      }
      return "pending";
    }
    function kn(e) {
      return "acked" === Rn(e);
    }
    function In(e) {
      const t = vn(e.filesDir);
      for (const i of e.requestIds) if (/^[0-9a-f]+$/i.test(i)) try {
        u.unlinkSync(Mn(t, i));
      } catch {}
    }
    async function _n(e) {
      const t = e.pollMs ?? 50,
        i = e.delay ?? (e => new Promise(t => setTimeout(t, e)));
      for (;;) {
        const s = Rn(e);
        if ("acked" === s) return "acked";
        if ("stale" === s) return "stale";
        if (!0 === e.shouldAbort?.()) return "aborted";
        await i(t);
      }
    }
    const En = Object.freeze({
      onDiskFull() {},
      onSymlinkRefused() {},
      onNetworkError() {},
      onThrottled() {},
      onMintGateStateChanged() {}
    });
    function Cn(e, t, i) {
      if (void 0 === e) return;
      const s = e[t];
      if ("function" != typeof s) return;
      let n;
      try {
        n = s.call(e, i);
      } catch {
        return;
      }
      null != n && "function" == typeof n.then && n.then(xn, xn);
    }
    function xn() {}
    class An extends Error {
      constructor(e) {
        super(`Agent store for this mount changed from ${e.expectedStoreId} to ${e.storeId}`), this.name = "AgentStoreStoreChangedError", this.expectedStoreId = e.expectedStoreId, this.storeId = e.storeId;
      }
    }
    const Tn = 18e5,
      Dn = Number.POSITIVE_INFINITY,
      Fn = {
        tokenMinted() {},
        tokenRefreshUnauthorized() {}
      };