function ss(e) {
        return function (e) {
          switch (e.mountKind) {
            case "self":
              if ("readWrite" !== e.syncMode || "direct" !== e.remoteTarget.kind || e.remoteTarget.agentId !== e.mountKey) throw new Error("invalid self Agent Store mount spec");
              return void Qn(e.mountKey);
            case "peer":
              if ("readWrite" !== e.syncMode || "direct" !== e.remoteTarget.kind || e.remoteTarget.agentId !== e.mountKey) throw new Error("invalid peer Agent Store mount spec");
              return void Xn(e.mountKey, {
                ...(void 0 !== e.alias ? {
                  alias: e.alias
                } : {}),
                ...(!0 === e.isProjectStore ? {
                  isProjectStore: !0
                } : {})
              });
            case "share":
              if ("readOnly" !== e.syncMode || "share" !== e.remoteTarget.kind || e.remoteTarget.shareId !== e.mountKey) throw new Error("invalid share Agent Store mount spec");
              return void Zn(e.mountKey, {
                ...(void 0 !== e.alias ? {
                  alias: e.alias
                } : {})
              });
            case "principal":
              if ("direct" !== e.remoteTarget.kind || e.remoteTarget.agentId !== e.mountKey) throw new Error("invalid principal Agent Store mount spec");
              es(e.mountKey, {
                alias: e.alias,
                syncMode: e.syncMode
              });
          }
        }(e), JSON.stringify(function (e) {
          const t = e.mountKey;
          switch (e.mountKind) {
            case "self":
              return {
                version: 1,
                kind: "self",
                mountKey: t,
                readOnly: !1
              };
            case "peer":
              return {
                version: 1,
                kind: "peer",
                mountKey: t,
                readOnly: !1,
                remoteId: ns(e),
                ...(void 0 !== e.alias ? {
                  alias: e.alias
                } : {})
              };
            case "share":
              return {
                version: 1,
                kind: "share",
                mountKey: t,
                readOnly: !0,
                remoteId: ns(e),
                ...(void 0 !== e.alias ? {
                  alias: e.alias
                } : {})
              };
            case "principal":
              return {
                version: 1,
                kind: "principal",
                mountKey: t,
                readOnly: (r = e.syncMode, "readOnly" === r),
                remoteId: ns(e),
                alias: e.alias
              };
          }
          var r;
        }(e), void 0, 2);
      }
      function os(e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        if ("object" != typeof (r = t) || null === r || Array.isArray(r)) return;
        var r;
        if (1 !== t.version) return;
        const n = t.kind,
          s = t.mountKey,
          o = t.readOnly;
        if ("string" != typeof n || "string" != typeof s || "boolean" != typeof o) return;
        if (void 0 !== t.remoteId && "string" != typeof t.remoteId) return;
        if (void 0 !== t.alias && "string" != typeof t.alias) return;
        const i = t.remoteId,
          a = {
            mountKey: s,
            remoteId: i,
            readOnly: o,
            alias: t.alias
          };
        if (void 0 !== i || "self" === n) switch (n) {
          case "self":
            return function ({
              mountKey: e,
              remoteId: t,
              readOnly: r,
              alias: n
            }) {
              if (void 0 === t && !r && void 0 === n) try {
                return Qn(e);
              } catch {
                return;
              }
            }(a);
          case "peer":
            return function ({
              mountKey: e,
              remoteId: t,
              readOnly: r,
              alias: n
            }) {
              if (!r && void 0 !== t && t === e) try {
                return Xn(e, {
                  ...(void 0 !== n ? {
                    alias: n
                  } : {})
                });
              } catch {
                return;
              }
            }(a);
          case "share":
            return function ({
              mountKey: e,
              remoteId: t,
              readOnly: r,
              alias: n
            }) {
              if (r && void 0 !== t && t === e) try {
                return Zn(e, {
                  ...(void 0 !== n ? {
                    alias: n
                  } : {})
                });
              } catch {
                return;
              }
            }(a);
          case "principal":
            return function ({
              mountKey: e,
              remoteId: t,
              readOnly: r,
              alias: n
            }) {
              if (void 0 !== t && t === e && ("user" === n || "team" === n || "automation" === n)) try {
                return es(e, {
                  alias: n,
                  syncMode: rs(r)
                });
              } catch {
                return;
              }
            }(a);
          default:
            return;
        }
      }
      const is = {
        symlink_refused: "store-path-symlink",
        insecure_permissions: "store-path-insecure-permissions",
        foreign_uid: "store-path-foreign-uid",
        missing_uid: "store-path-missing-uid",
        not_directory: "store-path-not-directory",
        acl_refused: "store-path-acl-refused",
        invalid_store_base: "store-path-invalid-base",
        invalid_agent_id: "store-path-invalid-agent-id",
        missing_homedir: "store-path-missing-homedir",
        unsupported_platform: "store-path-unsupported-platform"
      };
      function as(e, t, r) {
        return void 0 === r ? {
          outcome: e,
          reason: t
        } : {
          outcome: e,
          reason: t,
          syncState: r
        };
      }
      function cs(e) {
        if (e instanceof ae) return cs(e.cause);
        if (we(e)) return "mint-sync-disabled";
        if (e instanceof mn && "unsupported_schema_version" === e.code) return "index-schema-unsupported";
        if (e instanceof Yt) switch (e.code) {
          case "foreign_identity_lock":
            return "lock-foreign-identity";
          case "invalid_lockfile":
            return "lock-unreadable";
          case "missing_identity":
            return "lock-identity-missing";
        }
        if (e instanceof Jt.y$) return is[e.code];
        if (e instanceof f) return "unsafe-relative-path";
        if (void 0 !== Ee(e)) return "quota-exceeded";
        if (void 0 !== Re(e)) return "backend-throttled";
        if (e instanceof i) return "mint-unauthorized";
        const t = oe(e);
        return t === se.C.Unauthenticated || t === se.C.PermissionDenied ? "mint-unauthorized" : t === se.C.NotFound ? "mint-not-found" : "ENOSPC" === function (e) {
          if ("object" != typeof e || null === e || !("code" in e)) return;
          const t = e.code;
          return "string" == typeof t ? t : void 0;
        }(e) ? "disk-full" : "other";
      }
      class ls {
        constructor(e) {
          if (this.inner = e.inner, this.target = e.target, "direct" === this.target.kind) {
            const e = this.inner.completeMultipartWrites;
            void 0 !== e && (this.completeMultipartWrites = t => e.call(this.inner, this.rewriteWriteMutation(t)));
            const t = this.inner.abortMultipartWrites;
            void 0 !== t && (this.abortMultipartWrites = e => t.call(this.inner, this.rewriteWriteMutation(e)));
            const r = this.inner.rmdir;
            void 0 !== r && (this.rmdir = e => r.call(this.inner, this.rewriteWriteMutation(e)));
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
      class us extends Error {
        constructor(e) {
          super(e.message), this.name = "PresignedUrlRejectedError", this.code = e.code, this.url = e.url;
        }
      }
      function ds(e) {
        if (bs(e), "https:" !== e.protocol) throw new us({
          code: "scheme_not_allowed",
          message: `Refused presigned URL with non-https scheme: ${e.protocol}`,
          url: Ss(e)
        });
        const t = Es(e.hostname);
        if (function (e) {
          if (0 === e.length) return !0;
          if (xs(e)) return !0;
          if (Is(e)) return Ts(e);
          if (function (e) {
            return e.includes(":");
          }(e)) return function (e) {
            const t = e.toLowerCase();
            if ("::" === t || "::1" === t) return !0;
            const r = function (e) {
              const t = e.match(/^(?:0:0:0:0:0|::):?ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/i);
              if (t) return t[1];
              if (e.startsWith("::ffff:")) {
                const t = e.slice(7);
                if (Is(t)) return t;
                const r = t.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/i);
                if (r) {
                  const e = Number.parseInt(r[1], 16),
                    t = Number.parseInt(r[2], 16);
                  if (Number.isFinite(e) && Number.isFinite(t) && e >= 0 && e <= 65535 && t >= 0 && t <= 65535) return `${e >> 8 & 255}.${255 & e}.${t >> 8 & 255}.${255 & t}`;
                }
              }
              return;
            }(t);
            if (void 0 !== r) return Ts(r);
            if (t.startsWith("fc") || t.startsWith("fd")) return !0;
            if (t.startsWith("fe8") || t.startsWith("fe9")) return !0;
            if (t.startsWith("fea") || t.startsWith("feb")) return !0;
            if (t.startsWith("ff")) return !0;
            return !1;
          }(e);
          return !1;
        }(t)) throw new us({
          code: "private_host_not_allowed",
          message: `Refused https presigned URL with private/internal host: ${t}`,
          url: Ss(e)
        });
        if (!ps(t)) throw new us({
          code: "host_not_allowed",
          message: `Refused presigned URL whose host is not an AWS S3 endpoint: ${t}`,
          url: Ss(e)
        });
      }
      function ps(e) {
        const t = e.toLowerCase();
        if ("amazonaws.com" !== t && !t.endsWith(".amazonaws.com")) return !1;
        return t.split(".").some(e => ms.has(e));
      }
      const ms = new Set(["s3", "s3-accelerate", "s3-fips"]);
      function hs(e) {
        const t = new Set(e.map(e => e.toLowerCase()));
        return e => {
          if (ds(e), !t.has(e.hostname.toLowerCase())) throw new us({
            code: "host_not_allowed",
            message: `Refused presigned URL whose host is not in the allowlist: ${e.hostname}`,
            url: Ss(e)
          });
        };
      }
      const fs = ["agent-stores.s3.us-east-1.amazonaws.com", "agent-stores.s3.amazonaws.com"],
        gs = ["agent-stores-928182716709-us-west-2-an.s3.us-west-2.amazonaws.com", "agent-stores-928182716709-us-west-2-an.s3.amazonaws.com"];
      function ys() {
        return hs(fs);
      }
      function ws(e) {
        const t = e.trim();
        return "" !== t && (t.includes("localhost") || t.includes("lclhst.build"));
      }
      function vs(e) {
        return ws(e) ? function () {
          const e = ys();
          return t => {
            bs(t);
            const r = Es(t.hostname);
            "http:" === t.protocol && xs(r) || e(t);
          };
        }() : function (e) {
          try {
            const t = new URL(e).hostname.toLowerCase();
            return "playground.cursor.sh" === t || t.endsWith(".playground.cursor.sh");
          } catch {
            return !1;
          }
        }(e) ? hs(gs) : ys();
      }
      function _s(e) {
        bs(e);
        const t = Es(e.hostname);
        "http:" === e.protocol && xs(t) || ds(e);
      }
      function bs(e) {
        if ("" !== e.username || "" !== e.password) throw new us({
          code: "userinfo_not_allowed",
          message: "Refused presigned URL with embedded userinfo",
          url: Ss(e)
        });
      }
      function Ss(e) {
        try {
          const t = "string" == typeof e ? new URL(e) : e;
          return `${t.protocol}//${t.host}${t.pathname}`;
        } catch {
          return "<unparseable-presigned-url>";
        }
      }
      function ks(e) {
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
      function xs(e) {
        const t = e.toLowerCase();
        return "localhost" === t || "ip6-localhost" === t || "127.0.0.1" === t || "::1" === t || "0:0:0:0:0:0:0:1" === t;
      }
      function Es(e) {
        return e.startsWith("[") && e.endsWith("]") ? e.slice(1, -1) : e;
      }
      function Is(e) {
        const t = e.split(".");
        return 4 === t.length && t.every(e => {
          if (0 === e.length || e.length > 3) return !1;
          if (!/^\d+$/.test(e)) return !1;
          const t = Number(e);
          return Number.isInteger(t) && t >= 0 && t <= 255;
        });
      }
      function Ts(e) {
        const [t, r] = e.split(".").map(Number);
        return void 0 === t || void 0 === r || 0 === t || 10 === t || 127 === t || 169 === t && 254 === r || 172 === t && r >= 16 && r <= 31 || 192 === t && 168 === r || 100 === t && r >= 64 && r <= 127 || t >= 224 && t <= 239 || t >= 240;
      }
      async function Cs(e) {
        const t = e.runPresign ?? (async e => e()),
          r = e.runS3 ?? (async e => e()),
          [n] = await t(() => e.client.presignReads({
            agentId: e.agentId,
            relPaths: [e.relPath],
            signal: e.signal
          }));
        if (void 0 === n) throw new Error(`agent-store baseline probe returned no read for ${e.relPath}`);
        let s, o;
        try {
          s = w(e.relPath), o = w(n.relPath);
        } catch (t) {
          throw new Error(`agent-store baseline probe relPath mismatch for ${e.relPath}: ${t instanceof Error ? t.message : String(t)}`);
        }
        if (o !== s) throw new Error(`agent-store baseline probe relPath mismatch for ${e.relPath} (got ${n.relPath})`);
        ks({
          rawUrl: n.url,
          relPath: e.relPath,
          validatePresignedUrl: e.validatePresignedUrl
        });
        const i = async t => e.fetchImpl(n.url, {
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
        let a = await r(() => i(!0));
        416 === a.status && (await a.body?.cancel(), a = await r(() => i(!1)));
        try {
          if (404 === a.status) return {
            kind: "absent"
          };
          if (200 !== a.status && 206 !== a.status) throw new Error(`agent-store baseline probe failed for ${e.relPath}: ${a.status}`);
          const t = ze(a.headers.get("etag") ?? void 0);
          if (0 === t.length) throw new Error(`agent-store baseline probe for ${e.relPath} returned no usable etag`);
          return {
            kind: "exists",
            etag: t
          };
        } finally {
          await a.body?.cancel();
        }
      }
      var Ps = r(77598);
      const As = "path-sync-requests";
      function Rs(e) {
        return h.join(h.dirname(h.resolve(e)), ".sync", As);
      }
      function Ms(e, t) {
        return h.join(e, `${t}.json`);
      }
      function Js(e) {
        const t = [],
          r = new Set();
        for (const n of e) {
          let e;
          try {
            e = w(n);
          } catch {
            return;
          }
          r.has(e) || (r.add(e), t.push(e));
        }
        return t;
      }
      async function Os(e) {
        const t = Js(e.relPaths);
        if (void 0 === t || 0 === t.length) return;
        const r = Rs(e.filesDir);
        try {
          (0, Jt.Ew)(r);
        } catch {
          return;
        }
        const n = (0, Ps.randomBytes)(16).toString("hex"),
          s = {
            v: 1,
            id: n,
            relPaths: t,
            createdAtMs: (e.now ?? Date.now)(),
            kind: e.kind ?? "push"
          },
          o = Ms(r, n);
        try {
          await $t(o, `${JSON.stringify(s)}\n`, 384);
        } catch {
          return;
        }
        return n;
      }
      function Bs(e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch {
          return;
        }
        if ("object" != typeof t || null === t) return;
        const r = t;
        if (1 !== r.v) return;
        if ("string" != typeof r.id || 0 === r.id.length) return;
        if (!Array.isArray(r.relPaths)) return;
        if ("number" != typeof r.createdAtMs || !Number.isFinite(r.createdAtMs)) return;
        const n = Js(r.relPaths.filter(e => "string" == typeof e));
        return void 0 !== n && 0 !== n.length ? {
          v: 1,
          id: r.id,
          relPaths: n,
          createdAtMs: r.createdAtMs,
          kind: "pull" === r.kind ? "pull" : "push"
        } : void 0;
      }
      function Ds(e) {
        const t = Rs(e.filesDir);
        let r;
        try {
          r = p.readdirSync(t);
        } catch {
          return [];
        }
        const n = (e.now ?? Date.now)(),
          s = e.staleMs ?? 6e4,
          o = [];
        for (const e of r) {
          if (!e.endsWith(".json")) continue;
          const r = h.join(t, e);
          let i, a;
          try {
            i = p.lstatSync(r);
          } catch {
            continue;
          }
          if (i.isSymbolicLink() || !i.isFile()) {
            try {
              p.unlinkSync(r);
            } catch {}
            continue;
          }
          try {
            a = p.readFileSync(r, "utf8");
          } catch {
            continue;
          }
          const c = Bs(a);
          if (void 0 !== c) {
            if (n - c.createdAtMs > s) try {
              p.unlinkSync(r);
            } catch {} else o.push(c);
          } else try {
            p.unlinkSync(r);
          } catch {}
        }
        return o;
      }
      function qs(e) {
        const t = Ms(Rs(e.filesDir), e.requestId);
        let r, n;
        try {
          r = p.lstatSync(t);
        } catch (e) {
          return "object" == typeof e && null !== e && "code" in e && "ENOENT" === e.code ? "acked" : "pending";
        }
        if (r.isSymbolicLink() || !r.isFile()) {
          try {
            p.unlinkSync(t);
          } catch {}
          return "stale";
        }
        try {
          n = p.readFileSync(t, "utf8");
        } catch {
          return "pending";
        }
        const s = Bs(n);
        if (void 0 === s) {
          try {
            p.unlinkSync(t);
          } catch {}
          return "stale";
        }
        const o = (e.now ?? Date.now)(),
          i = e.staleMs ?? 6e4;
        if (o - s.createdAtMs > i) {
          try {
            p.unlinkSync(t);
          } catch {}
          return "stale";
        }
        return "pending";
      }
      function Ns(e) {
        return "acked" === qs(e);
      }
      function Fs(e) {
        const t = Rs(e.filesDir);
        for (const r of e.requestIds) if (/^[0-9a-f]+$/i.test(r)) try {
          p.unlinkSync(Ms(t, r));
        } catch {}
      }
      async function Us(e) {
        const t = e.pollMs ?? 50,
          r = e.delay ?? (e => new Promise(t => setTimeout(t, e)));
        for (;;) {
          const n = qs(e);
          if ("acked" === n) return "acked";
          if ("stale" === n) return "stale";
          if (!0 === e.shouldAbort?.()) return "aborted";
          await r(t);
        }
      }
      const Ls = Object.freeze({
        onDiskFull() {},
        onSymlinkRefused() {},
        onNetworkError() {},
        onThrottled() {},
        onMintGateStateChanged() {}
      });
      function $s(e, t, r) {
        if (void 0 === e) return;
        const n = e[t];
        if ("function" != typeof n) return;
        let s;
        try {
          s = n.call(e, r);
        } catch {
          return;
        }
        null != s && "function" == typeof s.then && s.then(js, js);
      }
      function js() {}
      class Gs extends Error {
        constructor(e) {
          super(`Agent store for this mount changed from ${e.expectedStoreId} to ${e.storeId}`), this.name = "AgentStoreStoreChangedError", this.expectedStoreId = e.expectedStoreId, this.storeId = e.storeId;
        }
      }
      const zs = 18e5,
        Ws = Number.POSITIVE_INFINITY,
        Hs = {
          tokenMinted() {},
          tokenRefreshUnauthorized() {}
        };