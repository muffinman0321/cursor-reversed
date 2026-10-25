class ele {
        constructor(e, t) {
          this.cacheRoot = e, this.options = t, this.manifestCache = new Map();
        }
        get sparsePluginClones() {
          return this.options?.sparsePluginClones ?? !1;
        }
        remoteTimeoutMs() {
          return this.sparsePluginClones ? 18e5 : void 0;
        }
        localTimeoutMs() {
          return this.sparsePluginClones ? 6e5 : void 0;
        }
        lsRemoteTimeoutMs() {
          return this.sparsePluginClones ? 3e4 : void 0;
        }
        async cloneResolvedRef(e, t, r, n) {
          const o = {
              cwd: e,
              sshBatchMode: n?.sshBatchMode,
              extraGitConfig: {
                ...dae(this.options?.extraGitConfig),
                "safe.directory": e
              }
            },
            {
              sparse: s,
              sparseDirs: i
            } = await async function (e, t) {
              const r = "all" === e ? "all" : wae(e),
                n = t && "all" !== r && (await yae());
              return {
                materialize: r,
                sparse: n,
                sparseDirs: n ? (o = r, [...new Set([...hae, ...o])]) : []
              };
              var o;
            }(n?.materialize ?? "all", this.sparsePluginClones);
          await pae(["init"], {
            ...o,
            timeoutMs: this.localTimeoutMs()
          }), s && (await async function (e, t, r) {
            await pae(["sparse-checkout", "set", "--cone", "--", ...t], {
              ...r,
              cwd: e
            });
          }(e, i, {
            sshBatchMode: n?.sshBatchMode,
            extraGitConfig: dae(this.options?.extraGitConfig),
            timeoutMs: this.localTimeoutMs()
          }));
          const {
            stderr: a
          } = await pae(["fetch", "--depth", "1", ...(s ? ["--filter=blob:none"] : []), t, r], {
            ...o,
            timeoutMs: this.remoteTimeoutMs()
          });
          return await pae(["checkout", "FETCH_HEAD"], {
            ...o,
            timeoutMs: this.remoteTimeoutMs()
          }), {
            strategy: s ? "sparse" : "full",
            filterIgnoredByServer: s && (l = a ?? "", l.toLowerCase().includes("filtering not recognized by server"))
          };
          var l;
        }
        async createStagingDir() {
          const e = (0, xn.join)(this.cacheRoot, "_staging", (0, Ah.randomUUID)());
          return await (0, ZW.mkdir)(e, {
            recursive: !0
          }), e;
        }
        async moveToCanonicalDir(e, t) {
          return await (0, ZW.mkdir)((0, xn.dirname)(t), {
            recursive: !0
          }), await (0, ZW.rm)(t, Hae), await (0, ZW.rename)(e, t), t;
        }
        async cleanStaleStagingDirs() {
          const e = (0, xn.join)(this.cacheRoot, "_staging");
          try {
            const t = await (0, ZW.readdir)(e, {
                withFileTypes: !0
              }),
              r = Date.now();
            await Promise.all(t.filter(e => e.isDirectory()).map(async t => {
              try {
                const n = (0, xn.join)(e, t.name),
                  o = await (0, ZW.stat)(n);
                r - o.mtimeMs > ele.STALE_STAGING_THRESHOLD_MS && (await (0, ZW.rm)(n, Hae));
              } catch {}
            }));
          } catch {}
        }
        getLegacyCloneDir(e, t) {
          return (0, xn.join)(this.cacheRoot, zae(e), zae(t));
        }
        getCanonicalCloneDir(e, t) {
          const {
            host: r,
            pathSegments: n
          } = Xae(e);
          return (0, xn.join)(this.cacheRoot, zae(r), ...n.map(zae), zae(t));
        }
        getCanonicalRepoRootDir(e) {
          const {
            host: t,
            pathSegments: r
          } = Xae(e);
          return (0, xn.join)(this.cacheRoot, zae(t), ...r.map(zae));
        }
        async pruneSiblingCloneDirs(e, t, r) {
          const n = this.getCanonicalRepoRootDir(e),
            o = zae(t);
          try {
            const e = await (0, ZW.readdir)(n, {
              withFileTypes: !0
            });
            await Promise.all(e.filter(e => e.isDirectory() && e.name !== o).map(e => (0, ZW.rm)((0, xn.join)(n, e.name), Hae)));
          } catch {}
          if (void 0 !== r) try {
            await (0, ZW.rm)(r, Hae);
          } catch {}
        }
        async ensureCloned(e, t, r, n = wee, o) {
          const s = this.serializedOnRepo(this.getCanonicalRepoRootDir(t), () => this.ensureClonedImpl(e, t, r, n, o?.materialize ?? "all"));
          if (this.sparsePluginClones) return s;
          return (0, au.wj)(s, 3e4, `ensureCloned timed out after 30000ms for ${t} @ ${r}`);
        }
        async ensureMaterialized(e, t, r = wee) {
          const n = this.serializedOnRepo((0, xn.dirname)(e), async () => {
            const n = performance.now();
            try {
              await _ae(e, t, {
                extraGitConfig: dae(this.options?.extraGitConfig),
                timeoutMs: this.remoteTimeoutMs()
              }), r.increment("marketplace_cache_manager.ensure_materialized.success", 1), r.distribution("marketplace_cache_manager.ensure_materialized.duration", performance.now() - n);
            } catch (o) {
              throw r.log("error", "Failed to materialize plugin directories in sparse marketplace clone", {
                clonePath: e,
                spec: "all" === t ? "all" : t.join(","),
                error: String(o),
                errorCategory: Zae(o)
              }), r.increment("marketplace_cache_manager.ensure_materialized.error", 1, {
                error_category: Zae(o)
              }), r.distribution("marketplace_cache_manager.ensure_materialized.duration", performance.now() - n, {
                outcome: "error"
              }), o;
            }
          });
          if (this.sparsePluginClones) return n;
          return (0, au.wj)(n, 3e4, `ensureMaterialized timed out after 30000ms for ${e}`);
        }
        async serializedOnRepo(e, t) {
          const r = `${this.cacheRoot}:${e}`,
            n = (Qae.get(r) ?? Promise.resolve()).catch(() => {}).then(t);
          Qae.set(r, n);
          try {
            return await n;
          } finally {
            Qae.get(r) === n && Qae.delete(r);
          }
        }
        async ensureClonedImpl(e, t, r, n, o) {
          n.log("info", `MarketplaceCacheManager: Ensuring cloned ${e} at ${t}@${r}`, {
            marketplaceId: e,
            gitUrl: t,
            ref: r
          });
          const s = r.trim();
          let i,
            a = t.startsWith("git@") || t.startsWith("ssh://") ? null : qae(t);
          if (null !== a) try {
            i = (await Tae(a, s, {
              sshBatchMode: !0,
              extraGitConfig: dae(this.options?.extraGitConfig),
              timeoutMs: this.lsRemoteTimeoutMs()
            })).fullSha;
          } catch (e) {
            if (this.sparsePluginClones && Kae(e)) throw e;
            n.log("debug", "Failed to resolve remote ref using SSH URL, falling back to HTTPS", {
              gitUrl: t,
              ref: r,
              error: String(e),
              errorCategory: Vae(e)
            }), a = null, i = (await Tae(t, s, {
              extraGitConfig: dae(this.options?.extraGitConfig),
              timeoutMs: this.lsRemoteTimeoutMs()
            })).fullSha;
          } else i = (await Tae(t, s, {
            extraGitConfig: dae(this.options?.extraGitConfig),
            timeoutMs: this.lsRemoteTimeoutMs()
          })).fullSha;
          const l = this.getCanonicalCloneDir(t, i),
            c = this.getLegacyCloneDir(e, s);
          n.log("info", `MarketplaceCacheManager: Resolved clone directory for ${e} at ${t}@${r} to ${l}`, {
            marketplaceId: e,
            resolvedRef: i,
            originalRef: s
          });
          const u = performance.now(),
            d = (e, t) => {
              n.increment(`marketplace_cache_manager.ensure_cloned.${e}`, 1, t), n.distribution(`marketplace_cache_manager.ensure_cloned.${e}.duration`, performance.now() - u, t);
            };
          if (await this.isCloneComplete(l)) {
            await this.pruneSiblingCloneDirs(t, i, c);
            const e = await bae(l);
            return e && (await _ae(l, o, {
              extraGitConfig: dae(this.options?.extraGitConfig),
              timeoutMs: this.remoteTimeoutMs()
            })), d("cache_hit", {
              strategy: e ? "sparse" : "full"
            }), l;
          }
          return n.increment("marketplace_cache_manager.ensure_cloned.cache_miss", 1), this.cloneViaStaging(l, t, a, i, c, r, n, d, o);
        }
        async cloneViaStaging(e, t, r, n, o, s, i, a, l) {
          await this.cleanStaleStagingDirs();
          const c = await this.createStagingDir();
          i.log("info", `MarketplaceCacheManager: Cloning ${t}@${s} into staging directory: ${c}`, {
            gitUrl: t,
            ref: s,
            cloneDir: e
          });
          const u = this.sparsePluginClones ? setInterval(() => {
            const e = new Date();
            (0, ZW.utimes)(c, e, e).catch(() => {});
          }, ele.STAGING_HEARTBEAT_INTERVAL_MS) : void 0;
          u?.unref?.();
          try {
            let u;
            if (null !== r) try {
              u = await this.cloneResolvedRef(c, r, n, {
                sshBatchMode: !0,
                materialize: l
              });
            } catch (e) {
              if (this.sparsePluginClones && Kae(e)) throw e;
              i.log("debug", "Falling back to HTTPS clone due to SSH clone failure", {
                gitUrl: t,
                ref: s,
                error: String(e),
                errorCategory: Zae(e)
              }), await (0, ZW.rm)(c, Hae), await (0, ZW.mkdir)(c, {
                recursive: !0
              }), u = await this.cloneResolvedRef(c, t, n, {
                materialize: l
              });
            } else u = await this.cloneResolvedRef(c, t, n, {
              materialize: l
            });
            u.filterIgnoredByServer && (i.log("warn", "Server ignored --filter=blob:none; sparse clone downloaded a full pack", {
              gitUrl: t,
              ref: s
            }), i.increment("marketplace_cache_manager.ensure_cloned.filter_ignored_by_server", 1));
            const d = await this.moveToCanonicalDir(c, e);
            return await this.pruneSiblingCloneDirs(t, n, o), a("cache_write_success", {
              strategy: u.strategy
            }), d;
          } catch (e) {
            const r = Zae(e);
            throw a("error", {
              error_category: r
            }), i.log("error", "Failed to clone marketplace repository via staging clone", {
              gitUrl: t,
              ref: s,
              error: String(e),
              errorCategory: r
            }), i.captureException(e, {
              error_type: "clone_marketplace_repository",
              error_category: r
            }), e;
          } finally {
            void 0 !== u && clearInterval(u);
            try {
              await (0, ZW.rm)(c, Hae);
            } catch {}
          }
        }
        async isCloneComplete(e) {
          try {
            if (!(await (0, ZW.stat)(e)).isDirectory()) return !1;
            const t = await (0, ZW.readdir)(e);
            if (!t.includes(".git")) return !1;
            if (t.length > 1) return !0;
            try {
              return (await (0, ZW.stat)((0, xn.join)(e, ".git", "info", "sparse-checkout"))).isFile();
            } catch {
              return !1;
            }
          } catch {
            return !1;
          }
        }
        getPluginDir(e, t) {
          return function (e, t) {
            const r = (0, xn.resolve)(e),
              n = (0, xn.resolve)(e, t),
              o = (0, xn.relative)(r, n);
            if (o.startsWith("..") || (0, xn.isAbsolute)(o)) throw new Error(`Invalid subPath: path traversal not allowed (${JSON.stringify(t)})`);
            return n;
          }(e, t);
        }
        async copyPluginToDir(e, t) {
          await (0, ZW.mkdir)(t, {
            recursive: !0
          }), await (0, ZW.cp)(e, t, {
            recursive: !0,
            verbatimSymlinks: !0
          });
        }
        async readManifest(e, t = {}) {
          const r = function (e, t) {
            return JSON.stringify({
              clonePath: e,
              repoName: t.repoName ?? null,
              fallbackId: t.fallbackId ?? null
            });
          }(e, t);
          if (this.manifestCache.has(r)) return this.manifestCache.get(r) ?? null;
          const n = await async function (e, t = {}) {
            for (const r of Iee) {
              const n = (0, xn.join)(e, r);
              let o;
              try {
                o = await (0, ZW.readFile)(n, "utf-8");
              } catch {
                continue;
              }
              const s = rte(o, t);
              if (s.success) return s.data;
            }
            return null;
          }(e, t);
          return this.manifestCache.set(r, n), n;
        }
        async resolvePluginPath(e, t) {
          const r = await this.readManifest(e);
          if (!r) return null;
          const n = r.plugins.find(e => e.name === t.toLowerCase());
          if (!n) return null;
          const o = nte(n.source, r.metadata?.pluginRoot);
          return o && ote(o) ? o : null;
        }
        async discoverPlugins(e) {
          const t = await this.readManifest(e);
          return t ? function (e) {
            const t = [],
              r = function (e, t) {
                const r = [];
                for (const n of e) {
                  const e = n.source;
                  if ("string" != typeof e) switch (e.source) {
                    case "github":
                      r.push({
                        entry: n,
                        kind: "external-github",
                        externalUrl: `https://github.com/${e.repo}.git`,
                        externalRef: e.ref,
                        externalSha: e.sha,
                        effectiveRef: e.sha ?? e.ref
                      });
                      break;
                    case "url":
                      r.push({
                        entry: n,
                        kind: "external-url",
                        externalUrl: e.url,
                        externalRef: e.ref,
                        externalSha: e.sha,
                        effectiveRef: e.sha ?? e.ref
                      });
                      break;
                    case "git-subdir":
                      r.push({
                        entry: n,
                        kind: "external-git-subdir",
                        externalUrl: e.url,
                        externalRef: e.ref,
                        externalSha: e.sha,
                        effectiveRef: e.sha ?? e.ref,
                        subdirPath: e.path
                      });
                  } else {
                    const o = nte(e, t);
                    null !== o ? r.push({
                      entry: n,
                      kind: "local",
                      localPath: o
                    }) : r.push({
                      entry: n,
                      kind: "unresolvable",
                      rawSource: e
                    });
                  }
                }
                return r;
              }(e.plugins, e.metadata?.pluginRoot);
            for (const e of r) {
              const {
                  name: r,
                  displayName: n,
                  description: o,
                  version: s
                } = e.entry,
                i = {
                  name: r,
                  displayName: n,
                  description: o,
                  version: s
                };
              switch (e.kind) {
                case "local":
                  ote(e.localPath) && t.push({
                    ...i,
                    sourceType: "local",
                    gitPath: e.localPath
                  });
                  break;
                case "external-github":
                  t.push({
                    ...i,
                    sourceType: "github",
                    gitUrl: e.externalUrl,
                    gitRef: e.externalRef,
                    sha: e.externalSha
                  });
                  break;
                case "external-url":
                  t.push({
                    ...i,
                    sourceType: "url",
                    gitUrl: e.externalUrl,
                    gitRef: e.externalRef,
                    sha: e.externalSha
                  });
                  break;
                case "external-git-subdir":
                  t.push({
                    ...i,
                    sourceType: "git-subdir",
                    gitUrl: e.externalUrl,
                    gitRef: e.externalRef,
                    sha: e.externalSha,
                    subdirPath: e.subdirPath
                  });
                  break;
                case "unresolvable":
                  break;
                default:
              }
            }
            return t;
          }(t) : [];
        }
      }
      ele.STALE_STAGING_THRESHOLD_MS = 3e5, ele.STAGING_HEARTBEAT_INTERVAL_MS = 6e4;
      (0, U8.debuglog)("cursor-plugins");
      function tle(e) {
        return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
      }
      var rle,
        nle,
        ole,
        sle,
        ile,
        ale,
        lle,
        cle,
        ule,
        dle,
        ple,
        hle,
        mle,
        fle,
        gle,
        yle,
        vle,
        wle,
        ble,
        _le,
        Sle,
        xle,
        kle,
        Tle,
        Ele,
        Cle,
        Ile,
        Ale,
        Ple,
        Mle,
        Rle,
        Ole,
        Dle,
        Nle,
        Fle,
        Lle,
        Ule,
        Ble,
        $le,
        qle,
        jle,
        Jle,
        zle,
        Hle,
        Wle = {},
        Gle = {},
        Yle = {};
      function Vle() {
        if (rle) return Yle;
        function e(e) {
          return null == e;
        }
        return rle = 1, Yle.isNothing = e, Yle.isObject = function (e) {
          return "object" == typeof e && null !== e;
        }, Yle.toArray = function (t) {
          return Array.isArray(t) ? t : e(t) ? [] : [t];
        }, Yle.repeat = function (e, t) {
          let r = "";
          for (let n = 0; n < t; n += 1) r += e;
          return r;
        }, Yle.isNegativeZero = function (e) {
          return 0 === e && Number.NEGATIVE_INFINITY === 1 / e;
        }, Yle.extend = function (e, t) {
          if (t) {
            const r = Object.keys(t);
            for (let n = 0, o = r.length; n < o; n += 1) {
              const o = r[n];
              e[o] = t[o];
            }
          }
          return e;
        }, Yle;
      }
      function Kle() {
        if (ole) return nle;
        function e(e, t) {
          let r = "";
          const n = e.reason || "(unknown reason)";
          return e.mark ? (e.mark.name && (r += 'in "' + e.mark.name + '" '), r += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (r += "\n\n" + e.mark.snippet), n + " " + r) : n;
        }
        function t(t, r) {
          Error.call(this), this.name = "YAMLException", this.reason = t, this.mark = r, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
        }
        return ole = 1, t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = function (t) {
          return this.name + ": " + e(this, t);
        }, nle = t;
      }
      function Zle() {
        if (lle) return ale;
        lle = 1;
        const e = Kle(),
          t = ["kind", "multi", "resolve", "construct", "instanceOf", "predicate", "represent", "representName", "defaultStyle", "styleAliases"],
          r = ["scalar", "sequence", "mapping"];
        return ale = function (n, o) {
          if (o = o || {}, Object.keys(o).forEach((function (r) {
            if (-1 === t.indexOf(r)) throw new e('Unknown option "' + r + '" is met in definition of "' + n + '" YAML type.');
          })), this.options = o, this.tag = n, this.kind = o.kind || null, this.resolve = o.resolve || function () {
            return !0;
          }, this.construct = o.construct || function (e) {
            return e;
          }, this.instanceOf = o.instanceOf || null, this.predicate = o.predicate || null, this.represent = o.represent || null, this.representName = o.representName || null, this.defaultStyle = o.defaultStyle || null, this.multi = o.multi || !1, this.styleAliases = function (e) {
            const t = {};
            return null !== e && Object.keys(e).forEach((function (r) {
              e[r].forEach((function (e) {
                t[String(e)] = r;
              }));
            })), t;
          }(o.styleAliases || null), -1 === r.indexOf(this.kind)) throw new e('Unknown kind "' + this.kind + '" is specified for "' + n + '" YAML type.');
        };
      }
      function Xle() {
        if (ule) return cle;
        ule = 1;
        const e = Kle(),
          t = Zle();
        function r(e, t) {
          const r = [];
          return e[t].forEach((function (e) {
            let t = r.length;
            r.forEach((function (r, n) {
              r.tag === e.tag && r.kind === e.kind && r.multi === e.multi && (t = n);
            })), r[t] = e;
          })), r;
        }
        function n(e) {
          return this.extend(e);
        }
        return n.prototype.extend = function (o) {
          let s = [],
            i = [];
          if (o instanceof t) i.push(o);else if (Array.isArray(o)) i = i.concat(o);else {
            if (!o || !Array.isArray(o.implicit) && !Array.isArray(o.explicit)) throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
            o.implicit && (s = s.concat(o.implicit)), o.explicit && (i = i.concat(o.explicit));
          }
          s.forEach((function (r) {
            if (!(r instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
            if (r.loadKind && "scalar" !== r.loadKind) throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
            if (r.multi) throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
          })), i.forEach((function (r) {
            if (!(r instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
          }));
          const a = Object.create(n.prototype);
          return a.implicit = (this.implicit || []).concat(s), a.explicit = (this.explicit || []).concat(i), a.compiledImplicit = r(a, "implicit"), a.compiledExplicit = r(a, "explicit"), a.compiledTypeMap = function () {
            const e = {
              scalar: {},
              sequence: {},
              mapping: {},
              fallback: {},
              multi: {
                scalar: [],
                sequence: [],
                mapping: [],
                fallback: []
              }
            };
            function t(t) {
              t.multi ? (e.multi[t.kind].push(t), e.multi.fallback.push(t)) : e[t.kind][t.tag] = e.fallback[t.tag] = t;
            }
            for (let e = 0, r = arguments.length; e < r; e += 1) arguments[e].forEach(t);
            return e;
          }(a.compiledImplicit, a.compiledExplicit), a;
        }, cle = n;
      }
      function Qle() {
        if (ple) return dle;
        ple = 1;
        const e = Zle();
        return dle = new e("tag:yaml.org,2002:str", {
          kind: "scalar",
          construct: function (e) {
            return null !== e ? e : "";
          }
        });
      }
      function ece() {
        if (mle) return hle;
        mle = 1;
        const e = Zle();
        return hle = new e("tag:yaml.org,2002:seq", {
          kind: "sequence",
          construct: function (e) {
            return null !== e ? e : [];
          }
        });
      }
      function tce() {
        if (gle) return fle;
        gle = 1;
        const e = Zle();
        return fle = new e("tag:yaml.org,2002:map", {
          kind: "mapping",
          construct: function (e) {
            return null !== e ? e : {};
          }
        });
      }
      function rce() {
        if (vle) return yle;
        vle = 1;
        const e = Xle();
        return yle = new e({
          explicit: [Qle(), ece(), tce()]
        });
      }
      function nce() {
        if (ble) return wle;
        ble = 1;
        const e = Zle();
        return wle = new e("tag:yaml.org,2002:null", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !0;
            const t = e.length;
            return 1 === t && "~" === e || 4 === t && ("null" === e || "Null" === e || "NULL" === e);
          },
          construct: function () {
            return null;
          },
          predicate: function (e) {
            return null === e;
          },
          represent: {
            canonical: function () {
              return "~";
            },
            lowercase: function () {
              return "null";
            },
            uppercase: function () {
              return "NULL";
            },
            camelcase: function () {
              return "Null";
            },
            empty: function () {
              return "";
            }
          },
          defaultStyle: "lowercase"
        }), wle;
      }
      function oce() {
        if (Sle) return _le;
        Sle = 1;
        const e = Zle();
        return _le = new e("tag:yaml.org,2002:bool", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            const t = e.length;
            return 4 === t && ("true" === e || "True" === e || "TRUE" === e) || 5 === t && ("false" === e || "False" === e || "FALSE" === e);
          },
          construct: function (e) {
            return "true" === e || "True" === e || "TRUE" === e;
          },
          predicate: function (e) {
            return "[object Boolean]" === Object.prototype.toString.call(e);
          },
          represent: {
            lowercase: function (e) {
              return e ? "true" : "false";
            },
            uppercase: function (e) {
              return e ? "TRUE" : "FALSE";
            },
            camelcase: function (e) {
              return e ? "True" : "False";
            }
          },
          defaultStyle: "lowercase"
        }), _le;
      }
      function sce() {
        if (kle) return xle;
        kle = 1;
        const e = Vle(),
          t = Zle();
        function r(e) {
          return e >= 48 && e <= 55;
        }
        function n(e) {
          return e >= 48 && e <= 57;
        }
        function o(e) {
          let t = e,
            r = 1,
            n = t[0];
          if ("-" !== n && "+" !== n || ("-" === n && (r = -1), t = t.slice(1), n = t[0]), "0" === t) return 0;
          if ("0" === n) {
            if ("b" === t[1]) return r * parseInt(t.slice(2), 2);
            if ("x" === t[1]) return r * parseInt(t.slice(2), 16);
            if ("o" === t[1]) return r * parseInt(t.slice(2), 8);
          }
          return r * parseInt(t, 10);
        }
        return xle = new t("tag:yaml.org,2002:int", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            const t = e.length;
            let s = 0,
              i = !1;
            if (!t) return !1;
            let a = e[s];
            if ("-" !== a && "+" !== a || (a = e[++s]), "0" === a) {
              if (s + 1 === t) return !0;
              if (a = e[++s], "b" === a) {
                for (s++; s < t; s++) {
                  if (a = e[s], "0" !== a && "1" !== a) return !1;
                  i = !0;
                }
                return i && isFinite(o(e));
              }
              if ("x" === a) {
                for (s++; s < t; s++) {
                  if (!((l = e.charCodeAt(s)) >= 48 && l <= 57 || l >= 65 && l <= 70 || l >= 97 && l <= 102)) return !1;
                  i = !0;
                }
                return i && isFinite(o(e));
              }
              if ("o" === a) {
                for (s++; s < t; s++) {
                  if (!r(e.charCodeAt(s))) return !1;
                  i = !0;
                }
                return i && isFinite(o(e));
              }
            }
            for (var l; s < t; s++) {
              if (!n(e.charCodeAt(s))) return !1;
              i = !0;
            }
            return !!i && isFinite(o(e));
          },
          construct: function (e) {
            return o(e);
          },
          predicate: function (t) {
            return "[object Number]" === Object.prototype.toString.call(t) && t % 1 == 0 && !e.isNegativeZero(t);
          },
          represent: {
            binary: function (e) {
              return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
            },
            octal: function (e) {
              return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
            },
            decimal: function (e) {
              return e.toString(10);
            },
            hexadecimal: function (e) {
              return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
            }
          },
          defaultStyle: "decimal",
          styleAliases: {
            binary: [2, "bin"],
            octal: [8, "oct"],
            decimal: [10, "dec"],
            hexadecimal: [16, "hex"]
          }
        }), xle;
      }
      function ice() {
        if (Ele) return Tle;
        Ele = 1;
        const e = Vle(),
          t = Zle(),
          r = new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),
          n = new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
        const o = /^[-+]?[0-9]+e/;
        return Tle = new t("tag:yaml.org,2002:float", {
          kind: "scalar",
          resolve: function (e) {
            return null !== e && !!r.test(e) && (!!isFinite(parseFloat(e, 10)) || n.test(e));
          },
          construct: function (e) {
            let t = e.toLowerCase();
            const r = "-" === t[0] ? -1 : 1;
            return "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), ".inf" === t ? 1 === r ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : ".nan" === t ? NaN : r * parseFloat(t, 10);
          },
          predicate: function (t) {
            return "[object Number]" === Object.prototype.toString.call(t) && (t % 1 != 0 || e.isNegativeZero(t));
          },
          represent: function (t, r) {
            if (isNaN(t)) switch (r) {
              case "lowercase":
                return ".nan";
              case "uppercase":
                return ".NAN";
              case "camelcase":
                return ".NaN";
            } else if (Number.POSITIVE_INFINITY === t) switch (r) {
              case "lowercase":
                return ".inf";
              case "uppercase":
                return ".INF";
              case "camelcase":
                return ".Inf";
            } else if (Number.NEGATIVE_INFINITY === t) switch (r) {
              case "lowercase":
                return "-.inf";
              case "uppercase":
                return "-.INF";
              case "camelcase":
                return "-.Inf";
            } else if (e.isNegativeZero(t)) return "-0.0";
            const n = t.toString(10);
            return o.test(n) ? n.replace("e", ".e") : n;
          },
          defaultStyle: "lowercase"
        }), Tle;
      }
      function ace() {
        return Ile ? Cle : (Ile = 1, Cle = rce().extend({
          implicit: [nce(), oce(), sce(), ice()]
        }));
      }
      function lce() {
        return Ple ? Ale : (Ple = 1, Ale = ace());
      }
      function cce() {
        if (Rle) return Mle;
        Rle = 1;
        const e = Zle(),
          t = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),
          r = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
        return Mle = new e("tag:yaml.org,2002:timestamp", {
          kind: "scalar",
          resolve: function (e) {
            return null !== e && (null !== t.exec(e) || null !== r.exec(e));
          },
          construct: function (e) {
            let n = 0,
              o = null,
              s = t.exec(e);
            if (null === s && (s = r.exec(e)), null === s) throw new Error("Date resolve error");
            const i = +s[1],
              a = +s[2] - 1,
              l = +s[3];
            if (!s[4]) return new Date(Date.UTC(i, a, l));
            const c = +s[4],
              u = +s[5],
              d = +s[6];
            if (s[7]) {
              for (n = s[7].slice(0, 3); n.length < 3;) n += "0";
              n = +n;
            }
            if (s[9]) {
              o = 6e4 * (60 * +s[10] + +(s[11] || 0)), "-" === s[9] && (o = -o);
            }
            const p = new Date(Date.UTC(i, a, l, c, u, d, n));
            return o && p.setTime(p.getTime() - o), p;
          },
          instanceOf: Date,
          represent: function (e) {
            return e.toISOString();
          }
        }), Mle;
      }
      function uce() {
        if (Dle) return Ole;
        Dle = 1;
        const e = Zle();
        return Ole = new e("tag:yaml.org,2002:merge", {
          kind: "scalar",
          resolve: function (e) {
            return "<<" === e || null === e;
          }
        });
      }
      function dce() {
        if (Fle) return Nle;
        Fle = 1;
        const e = Zle(),
          t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
        return Nle = new e("tag:yaml.org,2002:binary", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            let r = 0;
            const n = e.length,
              o = t;
            for (let t = 0; t < n; t++) {
              const n = o.indexOf(e.charAt(t));
              if (!(n > 64)) {
                if (n < 0) return !1;
                r += 6;
              }
            }
            return r % 8 == 0;
          },
          construct: function (e) {
            const r = e.replace(/[\r\n=]/g, ""),
              n = r.length,
              o = t;
            let s = 0;
            const i = [];
            for (let e = 0; e < n; e++) e % 4 == 0 && e && (i.push(s >> 16 & 255), i.push(s >> 8 & 255), i.push(255 & s)), s = s << 6 | o.indexOf(r.charAt(e));
            const a = n % 4 * 6;
            return 0 === a ? (i.push(s >> 16 & 255), i.push(s >> 8 & 255), i.push(255 & s)) : 18 === a ? (i.push(s >> 10 & 255), i.push(s >> 2 & 255)) : 12 === a && i.push(s >> 4 & 255), new Uint8Array(i);
          },
          predicate: function (e) {
            return "[object Uint8Array]" === Object.prototype.toString.call(e);
          },
          represent: function (e) {
            let r = "",
              n = 0;
            const o = e.length,
              s = t;
            for (let t = 0; t < o; t++) t % 3 == 0 && t && (r += s[n >> 18 & 63], r += s[n >> 12 & 63], r += s[n >> 6 & 63], r += s[63 & n]), n = (n << 8) + e[t];
            const i = o % 3;
            return 0 === i ? (r += s[n >> 18 & 63], r += s[n >> 12 & 63], r += s[n >> 6 & 63], r += s[63 & n]) : 2 === i ? (r += s[n >> 10 & 63], r += s[n >> 4 & 63], r += s[n << 2 & 63], r += s[64]) : 1 === i && (r += s[n >> 2 & 63], r += s[n << 4 & 63], r += s[64], r += s[64]), r;
          }
        }), Nle;
      }