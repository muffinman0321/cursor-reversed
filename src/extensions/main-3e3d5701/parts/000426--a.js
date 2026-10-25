class $a {
        constructor(e, t) {
          this.cacheRoot = e, this.options = t, this.manifestCache = new Map();
        }
        get sparsePluginClones() {
          return this.options?.sparsePluginClones ?? !1;
        }
        remoteTimeoutMs() {
          return this.sparsePluginClones ? Ma : void 0;
        }
        localTimeoutMs() {
          return this.sparsePluginClones ? 6e5 : void 0;
        }
        lsRemoteTimeoutMs() {
          return this.sparsePluginClones ? 3e4 : void 0;
        }
        async cloneResolvedRef(e, t, r, n) {
          const s = {
              cwd: e,
              sshBatchMode: n?.sshBatchMode,
              extraGitConfig: {
                ...Li(this.options?.extraGitConfig),
                "safe.directory": e
              }
            },
            {
              sparse: o,
              sparseDirs: i
            } = await ta(n?.materialize ?? "all", this.sparsePluginClones);
          await $i(["init"], {
            ...s,
            timeoutMs: this.localTimeoutMs()
          }), o && (await na(e, i, {
            sshBatchMode: n?.sshBatchMode,
            extraGitConfig: Li(this.options?.extraGitConfig),
            timeoutMs: this.localTimeoutMs()
          }));
          const {
            stderr: a
          } = await $i(["fetch", "--depth", "1", ...(o ? ["--filter=blob:none"] : []), t, r], {
            ...s,
            timeoutMs: this.remoteTimeoutMs()
          });
          return await $i(["checkout", "FETCH_HEAD"], {
            ...s,
            timeoutMs: this.remoteTimeoutMs()
          }), {
            strategy: o ? "sparse" : "full",
            filterIgnoredByServer: o && ra(a ?? "")
          };
        }
        async createStagingDir() {
          const e = (0, I.join)(this.cacheRoot, "_staging", (0, E.randomUUID)());
          return await (0, ve.mkdir)(e, {
            recursive: !0
          }), e;
        }
        async moveToCanonicalDir(e, t) {
          return await (0, ve.mkdir)((0, I.dirname)(t), {
            recursive: !0
          }), await (0, ve.rm)(t, Ja), await (0, ve.rename)(e, t), t;
        }
        async cleanStaleStagingDirs() {
          const e = (0, I.join)(this.cacheRoot, "_staging");
          try {
            const t = await (0, ve.readdir)(e, {
                withFileTypes: !0
              }),
              r = Date.now();
            await Promise.all(t.filter(e => e.isDirectory()).map(async t => {
              try {
                const n = (0, I.join)(e, t.name),
                  s = await (0, ve.stat)(n);
                r - s.mtimeMs > $a.STALE_STAGING_THRESHOLD_MS && (await (0, ve.rm)(n, Ja));
              } catch {}
            }));
          } catch {}
        }
        getLegacyCloneDir(e, t) {
          return (0, I.join)(this.cacheRoot, Ra(e), Ra(t));
        }
        getCanonicalCloneDir(e, t) {
          const {
            host: r,
            pathSegments: n
          } = Ua(e);
          return (0, I.join)(this.cacheRoot, Ra(r), ...n.map(Ra), Ra(t));
        }
        getCanonicalRepoRootDir(e) {
          const {
            host: t,
            pathSegments: r
          } = Ua(e);
          return (0, I.join)(this.cacheRoot, Ra(t), ...r.map(Ra));
        }
        async pruneSiblingCloneDirs(e, t, r) {
          const n = this.getCanonicalRepoRootDir(e),
            s = Ra(t);
          try {
            const e = await (0, ve.readdir)(n, {
              withFileTypes: !0
            });
            await Promise.all(e.filter(e => e.isDirectory() && e.name !== s).map(e => (0, ve.rm)((0, I.join)(n, e.name), Ja)));
          } catch {}
          if (void 0 !== r) try {
            await (0, ve.rm)(r, Ja);
          } catch {}
        }
        async ensureCloned(e, t, r, n = s, o) {
          const i = this.serializedOnRepo(this.getCanonicalRepoRootDir(t), () => this.ensureClonedImpl(e, t, r, n, o?.materialize ?? "all"));
          if (this.sparsePluginClones) return i;
          return (0, Ca.wj)(i, 3e4, `ensureCloned timed out after 30000ms for ${t} @ ${r}`);
        }
        async ensureMaterialized(e, t, r = s) {
          const n = this.serializedOnRepo((0, I.dirname)(e), async () => {
            const n = performance.now();
            try {
              await oa(e, t, {
                extraGitConfig: Li(this.options?.extraGitConfig),
                timeoutMs: this.remoteTimeoutMs()
              }), r.increment("marketplace_cache_manager.ensure_materialized.success", 1), r.distribution("marketplace_cache_manager.ensure_materialized.duration", performance.now() - n);
            } catch (s) {
              throw r.log("error", "Failed to materialize plugin directories in sparse marketplace clone", {
                clonePath: e,
                spec: "all" === t ? "all" : t.join(","),
                error: String(s),
                errorCategory: Fa(s)
              }), r.increment("marketplace_cache_manager.ensure_materialized.error", 1, {
                error_category: Fa(s)
              }), r.distribution("marketplace_cache_manager.ensure_materialized.duration", performance.now() - n, {
                outcome: "error"
              }), s;
            }
          });
          if (this.sparsePluginClones) return n;
          return (0, Ca.wj)(n, 3e4, `ensureMaterialized timed out after 30000ms for ${e}`);
        }
        async serializedOnRepo(e, t) {
          const r = `${this.cacheRoot}:${e}`,
            n = (La.get(r) ?? Promise.resolve()).catch(() => {}).then(t);
          La.set(r, n);
          try {
            return await n;
          } finally {
            La.get(r) === n && La.delete(r);
          }
        }
        async ensureClonedImpl(e, t, r, n, s) {
          n.log("info", `MarketplaceCacheManager: Ensuring cloned ${e} at ${t}@${r}`, {
            marketplaceId: e,
            gitUrl: t,
            ref: r
          });
          const o = r.trim();
          let i,
            a = t.startsWith("git@") || t.startsWith("ssh://") ? null : ka(t);
          if (null !== a) try {
            i = (await Hi(a, o, {
              sshBatchMode: !0,
              extraGitConfig: Li(this.options?.extraGitConfig),
              timeoutMs: this.lsRemoteTimeoutMs()
            })).fullSha;
          } catch (e) {
            if (this.sparsePluginClones && Na(e)) throw e;
            n.log("debug", "Failed to resolve remote ref using SSH URL, falling back to HTTPS", {
              gitUrl: t,
              ref: r,
              error: String(e),
              errorCategory: qa(e)
            }), a = null, i = (await Hi(t, o, {
              extraGitConfig: Li(this.options?.extraGitConfig),
              timeoutMs: this.lsRemoteTimeoutMs()
            })).fullSha;
          } else i = (await Hi(t, o, {
            extraGitConfig: Li(this.options?.extraGitConfig),
            timeoutMs: this.lsRemoteTimeoutMs()
          })).fullSha;
          const c = this.getCanonicalCloneDir(t, i),
            l = this.getLegacyCloneDir(e, o);
          n.log("info", `MarketplaceCacheManager: Resolved clone directory for ${e} at ${t}@${r} to ${c}`, {
            marketplaceId: e,
            resolvedRef: i,
            originalRef: o
          });
          const u = performance.now(),
            d = (e, t) => {
              n.increment(`marketplace_cache_manager.ensure_cloned.${e}`, 1, t), n.distribution(`marketplace_cache_manager.ensure_cloned.${e}.duration`, performance.now() - u, t);
            };
          if (await this.isCloneComplete(c)) {
            await this.pruneSiblingCloneDirs(t, i, l);
            const e = await sa(c);
            return e && (await oa(c, s, {
              extraGitConfig: Li(this.options?.extraGitConfig),
              timeoutMs: this.remoteTimeoutMs()
            })), d("cache_hit", {
              strategy: e ? "sparse" : "full"
            }), c;
          }
          return n.increment("marketplace_cache_manager.ensure_cloned.cache_miss", 1), this.cloneViaStaging(c, t, a, i, l, r, n, d, s);
        }
        async cloneViaStaging(e, t, r, n, s, o, i, a, c) {
          await this.cleanStaleStagingDirs();
          const l = await this.createStagingDir();
          i.log("info", `MarketplaceCacheManager: Cloning ${t}@${o} into staging directory: ${l}`, {
            gitUrl: t,
            ref: o,
            cloneDir: e
          });
          const u = this.sparsePluginClones ? setInterval(() => {
            const e = new Date();
            (0, ve.utimes)(l, e, e).catch(() => {});
          }, $a.STAGING_HEARTBEAT_INTERVAL_MS) : void 0;
          u?.unref?.();
          try {
            let u;
            if (null !== r) try {
              u = await this.cloneResolvedRef(l, r, n, {
                sshBatchMode: !0,
                materialize: c
              });
            } catch (e) {
              if (this.sparsePluginClones && Na(e)) throw e;
              i.log("debug", "Falling back to HTTPS clone due to SSH clone failure", {
                gitUrl: t,
                ref: o,
                error: String(e),
                errorCategory: Fa(e)
              }), await (0, ve.rm)(l, Ja), await (0, ve.mkdir)(l, {
                recursive: !0
              }), u = await this.cloneResolvedRef(l, t, n, {
                materialize: c
              });
            } else u = await this.cloneResolvedRef(l, t, n, {
              materialize: c
            });
            u.filterIgnoredByServer && (i.log("warn", "Server ignored --filter=blob:none; sparse clone downloaded a full pack", {
              gitUrl: t,
              ref: o
            }), i.increment("marketplace_cache_manager.ensure_cloned.filter_ignored_by_server", 1));
            const d = await this.moveToCanonicalDir(l, e);
            return await this.pruneSiblingCloneDirs(t, n, s), a("cache_write_success", {
              strategy: u.strategy
            }), d;
          } catch (e) {
            const r = Fa(e);
            throw a("error", {
              error_category: r
            }), i.log("error", "Failed to clone marketplace repository via staging clone", {
              gitUrl: t,
              ref: o,
              error: String(e),
              errorCategory: r
            }), i.captureException(e, {
              error_type: "clone_marketplace_repository",
              error_category: r
            }), e;
          } finally {
            void 0 !== u && clearInterval(u);
            try {
              await (0, ve.rm)(l, Ja);
            } catch {}
          }
        }
        async isCloneComplete(e) {
          try {
            if (!(await (0, ve.stat)(e)).isDirectory()) return !1;
            const t = await (0, ve.readdir)(e);
            if (!t.includes(".git")) return !1;
            if (t.length > 1) return !0;
            try {
              return (await (0, ve.stat)((0, I.join)(e, ".git", "info", "sparse-checkout"))).isFile();
            } catch {
              return !1;
            }
          } catch {
            return !1;
          }
        }
        getPluginDir(e, t) {
          return Pa(e, t);
        }
        async copyPluginToDir(e, t) {
          await (0, ve.mkdir)(t, {
            recursive: !0
          }), await (0, ve.cp)(e, t, {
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
          const n = await ja(e, t);
          return this.manifestCache.set(r, n), n;
        }
        async resolvePluginPath(e, t) {
          const r = await this.readManifest(e);
          if (!r) return null;
          const n = r.plugins.find(e => e.name === t.toLowerCase());
          if (!n) return null;
          const s = he(n.source, r.metadata?.pluginRoot);
          return s && ge(s) ? s : null;
        }
        async discoverPlugins(e) {
          const t = await this.readManifest(e);
          return t ? Ga(t) : [];
        }
      }
      async function ja(e, t = {}) {
        for (const r of q) {
          const n = (0, I.join)(e, r);
          let s;
          try {
            s = await (0, ve.readFile)(n, "utf-8");
          } catch {
            continue;
          }
          const o = pe(s, t);
          if (o.success) return o.data;
        }
        return null;
      }
      function Ga(e) {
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
                const s = he(e, t);
                null !== s ? r.push({
                  entry: n,
                  kind: "local",
                  localPath: s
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
              description: s,
              version: o
            } = e.entry,
            i = {
              name: r,
              displayName: n,
              description: s,
              version: o
            };
          switch (e.kind) {
            case "local":
              ge(e.localPath) && t.push({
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
      }
      $a.STALE_STAGING_THRESHOLD_MS = 3e5, $a.STAGING_HEARTBEAT_INTERVAL_MS = 6e4;
      const za = (0, qi.debuglog)("cursor-plugins");
      function Wa(e) {
        const t = e.name?.trim();
        return void 0 !== t && t.length > 0 ? t : e.pluginId;
      }
      function Ha(e, t) {
        return void 0 !== e?.marketplace ? e.marketplace : void 0 !== e?.marketplaceId ? (t ?? []).find(t => void 0 !== t.id && String(t.id) === String(e.marketplaceId)) : void 0;
      }
      function Ka(e, t) {
        const r = t?.distributionGitUrl?.trim();
        return r ? t?.gitUrl && !oc(e, t.gitUrl) ? e : r : e;
      }
      function Va(e) {
        return e?.distributionGitUrl?.trim() || e?.gitUrl;
      }
      function Ya(e, t) {
        if (e.pinnedGitRef) return e.pinnedGitRef;
        if (e.plugin?.gitRef) return e.plugin.gitRef;
        const r = Ha(e.plugin, t),
          n = e.plugin?.gitUrl,
          s = r?.gitUrl;
        return !(n && s && n !== s) && r?.gitRef ? r.gitRef : "main";
      }
      const Qa = "backend-git://";
      function Xa(e, t, r) {
        const n = r ? `#${encodeURIComponent(r)}` : "";
        return `${Qa}${encodeURIComponent(e)}@${encodeURIComponent(t)}${n}`;
      }
      function Za(e) {
        if (!e.startsWith(Qa)) return null;
        const t = e.slice(14),
          r = t.indexOf("#"),
          n = r >= 0 ? t.slice(0, r) : t,
          s = r >= 0 ? t.slice(r + 1) : void 0,
          o = n.lastIndexOf("@");
        if (o < 0) return null;
        return {
          gitUrl: decodeURIComponent(n.slice(0, o)),
          ref: decodeURIComponent(n.slice(o + 1)),
          gitPath: s ? decodeURIComponent(s) : void 0
        };
      }
      const ec = "backend-release://";
      function tc(e) {
        const t = e.tag ? `@${encodeURIComponent(e.tag)}` : "";
        return `${ec}${encodeURIComponent(e.repo)}#${encodeURIComponent(e.asset)}${t}`;
      }
      function rc(e) {
        if (!e.startsWith(ec)) return null;
        const t = e.slice(18),
          r = t.indexOf("#");
        if (r < 0) return null;
        const n = decodeURIComponent(t.slice(0, r)),
          s = t.slice(r + 1),
          o = s.lastIndexOf("@");
        return {
          repo: n,
          asset: o >= 0 ? decodeURIComponent(s.slice(0, o)) : decodeURIComponent(s),
          tag: o >= 0 ? decodeURIComponent(s.slice(o + 1)) : void 0
        };
      }
      const nc = /^[0-9a-f]{7,40}$/i;
      function sc(e) {
        let t;
        try {
          t = Ua(e);
        } catch {
          return null;
        }
        return `${t.host}\0${t.pathSegments.join("\0")}`;
      }
      function oc(e, t) {
        if (e.trim() === t.trim()) return !0;
        const r = sc(e),
          n = sc(t);
        return null !== r && r === n;
      }
      const ic = 524288e3,
        ac = 104857600;
      async function cc(e, t, r, n, s, o) {
        const i = await async function (e) {
            const {
                repo: t,
                asset: r,
                tag: n
              } = e,
              {
                apiBase: s,
                ownerRepo: o,
                host: i
              } = function (e) {
                const t = e.split("/");
                if (3 === t.length) return {
                  apiBase: `https://${t[0]}/api/v3`,
                  ownerRepo: `${t[1]}/${t[2]}`,
                  host: t[0]
                };
                if (2 === t.length) return {
                  apiBase: "https://api.github.com",
                  ownerRepo: e,
                  host: "github.com"
                };
                throw new Error(`Invalid release repo format: ${e}`);
              }(t),
              a = "github.com" === i && void 0 !== e.githubToken && e.githubToken.length > 0 ? {
                Authorization: `token ${e.githubToken}`
              } : {},
              c = n ? `${s}/repos/${o}/releases/tags/${encodeURIComponent(n)}` : `${s}/repos/${o}/releases/latest`,
              l = await fetch(c, {
                headers: {
                  Accept: "application/vnd.github.v3+json",
                  "User-Agent": "CursorPluginInstaller",
                  ...a
                }
              });
            if (!l.ok) throw new Error(`Failed to fetch release from ${c}: ${l.status} ${l.statusText}`);
            const u = await l.json(),
              d = u.assets.find(e => e.name === r);
            if (!d) {
              const e = u.assets.map(e => e.name).join(", ");
              throw new Error(`Release asset "${r}" not found. Available assets: ${e}`);
            }
            if (d.size > ac) throw new Error(`Release asset "${r}" exceeds maximum size of 104857600 bytes (actual: ${d.size})`);
            const p = new URL(d.browser_download_url);
            if ("https:" !== p.protocol || !lc(p.hostname, i)) throw new Error(`Refusing to download release asset from untrusted host: ${p.hostname}`);
            const m = await fetch(d.browser_download_url, {
              headers: {
                "User-Agent": "CursorPluginInstaller",
                Accept: "application/octet-stream",
                ...a
              }
            });
            if (!m.ok) throw new Error(`Failed to download release asset: ${m.status} ${m.statusText}`);
            if (m.url) {
              const e = new URL(m.url);
              if ("https:" !== e.protocol || !lc(e.hostname, i)) throw new Error(`Refusing to download release asset: redirected to untrusted host: ${e.hostname}`);
            }
            const h = Buffer.from(await m.arrayBuffer());
            if (h.byteLength > ac) throw new Error(`Release asset "${r}" actual download size exceeds maximum of 104857600 bytes (actual: ${h.byteLength})`);
            if (e.expectedSha256) {
              const t = (0, E.createHash)("sha256").update(h).digest("hex");
              if (t !== e.expectedSha256) throw new Error(`Release asset "${r}" integrity check failed: expected SHA-256 ${e.expectedSha256}, got ${t}`);
            }
            return h;
          }({
            repo: e,
            asset: t,
            tag: r,
            expectedSha256: s,
            githubToken: o
          }),
          a = i.byteLength;
        await (0, ve.mkdir)(n, {
          recursive: !0
        });
        const c = await (0, ve.mkdtemp)((0, I.join)((0, Di.tmpdir)(), "release-asset-")),
          l = (0, I.join)(c, "asset.tar.gz"),
          u = (0, I.join)(c, "extracted");
        try {
          await (0, ve.writeFile)(l, i), await (0, ve.mkdir)(u, {
            recursive: !0
          });
          let e = 0,
            t = 0;
          await bi({
            file: l,
            cwd: u,
            onReadEntry: r => {
              if (t++, t > 5e4) throw new Error("Release archive contains too many files (>50000).");
              if (e += r.size, e > ic) throw new Error("Release archive uncompressed size exceeds maximum of 524288000 bytes.");
              if (a > 0 && e / a > 100) throw new Error("Release archive has suspicious compression ratio (>100x).");
            }
          });
          const r = await (0, ve.readdir)(u, {
              withFileTypes: !0
            }),
            s = r.filter(e => e.isDirectory()),
            o = r.filter(e => e.isFile());
          let c = u;
          if (1 === s.length && 0 === o.length) {
            const e = (0, I.join)(u, s[0].name),
              t = await (0, ve.readdir)(e);
            t.some(e => D.includes(e)) && (c = e);
          }
          const d = await (0, ve.readdir)(c);
          await Promise.all(d.map(e => (0, ve.cp)((0, I.join)(c, e), (0, I.join)(n, e), {
            recursive: !0,
            verbatimSymlinks: !0
          })));
        } finally {
          await (0, ve.rm)(c, {
            recursive: !0,
            force: !0
          }).catch(() => {});
        }
      }
      function lc(e, t) {
        return !(e !== t && !e.endsWith(".githubusercontent.com")) || ("github.com" === t ? "github.com" === e : e.endsWith(`.${t}`));
      }
      async function uc(e, t, r = s, n, o) {
        const i = o?.sparsePluginClones ?? !1,
          a = i ? Ma : void 0,
          c = rc(e.downloadUrl);
        if (c) {
          if (e.gitPath) {
            const r = await (0, ve.mkdtemp)((0, I.join)((0, Di.tmpdir)(), "release-plugin-"));
            try {
              await cc(c.repo, c.asset, c.tag, r, o?.expectedReleaseAssetSha256, o?.githubToken);
              const n = Pa(r, e.gitPath);
              await (0, ve.mkdir)(t, {
                recursive: !0
              }), await (0, ve.cp)(n, t, {
                recursive: !0,
                verbatimSymlinks: !0
              });
            } finally {
              await (0, ve.rm)(r, {
                recursive: !0,
                force: !0
              }).catch(() => {});
            }
          } else await cc(c.repo, c.asset, c.tag, t, o?.expectedReleaseAssetSha256, o?.githubToken);
          return;
        }
        const l = Za(e.downloadUrl);
        if (!l) throw new Error(`Invalid download URL format for plugin ${e.pluginId}: ${e.downloadUrl}`);
        const u = await (0, ve.mkdtemp)((0, I.join)((0, Di.tmpdir)(), "backend-plugin-"));
        try {
          let o;
          if (await async function (e, t, r, n = s, o, i = "all", a = !1) {
            const c = performance.now(),
              l = nc.test(t),
              u = "HEAD" === t.toUpperCase(),
              d = {
                ...o,
                "safe.directory": r
              },
              p = a ? Ma : void 0,
              m = a ? 6e5 : void 0,
              {
                sparse: h,
                sparseDirs: f
              } = await ta(i, a),
              g = h ? ["--filter=blob:none", "--sparse"] : [],
              y = !!h || void 0,
              w = async e => {
                h && (await na(r, f, {
                  extraGitConfig: d,
                  timeoutMs: e,
                  sshBatchMode: !0
                }));
              },
              v = async (e, n) => {
                let s = "";
                return u ? ({
                  stderr: s
                } = await $i(["clone", "--depth", "1", ...g, e, r], {
                  extraGitConfig: d,
                  timeoutMs: p,
                  sshBatchMode: n
                }), await w(p)) : l ? (await $i(["init"], {
                  cwd: r,
                  extraGitConfig: d,
                  timeoutMs: m
                }), await $i(["remote", "add", "origin", e], {
                  cwd: r,
                  extraGitConfig: d,
                  timeoutMs: m
                }), await w(m), {
                  stderr: s
                } = await $i(["fetch", "--depth", "1", ...(h ? ["--filter=blob:none"] : []), "origin", t], {
                  cwd: r,
                  extraGitConfig: d,
                  timeoutMs: p,
                  sshBatchMode: n
                }), await $i(["checkout", "FETCH_HEAD"], {
                  cwd: r,
                  extraGitConfig: d,
                  timeoutMs: p,
                  sshBatchMode: n
                })) : ({
                  stderr: s
                } = await $i(["clone", "--depth", "1", "--branch", t, ...g, e, r], {
                  extraGitConfig: d,
                  timeoutMs: p,
                  sshBatchMode: n
                }), await w(p)), s;
              },
              _ = e.startsWith("git@") || e.startsWith("ssh://") ? null : ka(e);
            let b = "";
            if (null !== _) try {
              b = await v(_, !0);
            } catch (t) {
              if (a && Na(t)) throw t;
              await (0, ve.rm)(r, {
                recursive: !0,
                force: !0
              }), await (0, ve.mkdir)(r, {
                recursive: !0
              }), b = await v(e, y);
            } else b = await v(e, y);
            h && ra(b) && (n.log("warn", `shallowClone: server ignored --filter=blob:none for ${e}; sparse clone downloaded a full pack`), n.increment("backend_marketplace_client.shallow_clone.filter_ignored_by_server", 1));
            const S = (performance.now() - c).toFixed(1);
            za("shallowClone %s@%s completed in %sms", e, t, S), n.log("info", `shallowClone ${e}@${t} completed in ${S}ms (${h ? "sparse" : "full"})`);
          }(l.gitUrl, l.ref, u, r, n, l.gitPath ? ea([l.gitPath]) : [], i), l.gitPath) o = Pa(u, l.gitPath);else {
            const t = await async function (e, t) {
              for (const r of q) {
                const n = (0, I.join)(e, r);
                let s;
                try {
                  s = await (0, ve.readFile)(n, "utf-8");
                } catch {
                  continue;
                }
                const o = pe(s);
                if (!o.success) return {
                  type: "manifest-unresolved",
                  reason: `Invalid marketplace manifest at ${r}: ${o.error}`
                };
                const i = o.data,
                  a = i.plugins.find(e => e.name === t.toLowerCase());
                if (!a) return {
                  type: "manifest-unresolved",
                  reason: `Plugin ${JSON.stringify(t)} not found in ${r}`
                };
                if ("string" != typeof a.source && "git-subdir" === a.source.source) return {
                  type: "manifest-unresolved",
                  reason: `Plugin ${JSON.stringify(t)} uses unsupported git-subdir source`
                };
                const c = he(a.source, i.metadata?.pluginRoot);
                return c && ge(c) ? {
                  type: "resolved",
                  gitPath: c
                } : {
                  type: "manifest-unresolved",
                  reason: `Plugin ${JSON.stringify(t)} has unresolved or unsafe source path`
                };
              }
              return {
                type: "no-manifest"
              };
            }(u, e.name);
            if ("resolved" === t.type) await oa(u, ea([t.gitPath]), {
              extraGitConfig: n,
              timeoutMs: a
            }), o = Pa(u, t.gitPath);else {
              if ("manifest-unresolved" === t.type) throw new Error(`Unable to install plugin ${JSON.stringify(e.name)} without gitPath: ${t.reason}`);
              await oa(u, "all", {
                extraGitConfig: n,
                timeoutMs: a
              }), o = u;
            }
          }
          await (0, ve.mkdir)(t, {
            recursive: !0
          }), await (0, ve.cp)(o, t, {
            recursive: !0,
            verbatimSymlinks: !0
          });
        } finally {
          await (0, ve.rm)(u, {
            recursive: !0,
            force: !0
          }).catch(() => {});
        }
      }