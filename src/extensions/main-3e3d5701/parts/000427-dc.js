class dc {
        constructor(e, t, r, n, o) {
          this.getEffectiveUserPlugins = e;
          const i = "string" == typeof t || void 0 === t ? {
              marketplaceCacheRoot: t,
              pluginLogger: r,
              marketplaceCacheOptions: n,
              listOptions: o
            } : t,
            a = i.marketplaceCacheOptions ?? n;
          this.pluginLogger = i.pluginLogger ?? r ?? s, this.extraGitConfig = i.extraGitConfig, this.awaitAuthReady = i.awaitAuthReady, this.githubToken = i.githubToken, this.sparsePluginClones = i.sparsePluginClones ?? !1, this.marketplaceCache = i.marketplaceCacheRoot ? new $a(i.marketplaceCacheRoot, {
            ...a,
            extraGitConfig: a?.extraGitConfig ?? i.extraGitConfig,
            sparsePluginClones: this.sparsePluginClones
          }) : void 0;
          const c = i.listOptions ?? o;
          this.allowedMarketplaceNames = c?.allowedMarketplaceNames ? new Set(c.allowedMarketplaceNames) : void 0, this.enableInlinePlugins = c?.enableInlinePlugins ?? !1;
        }
        isMarketplaceAllowed(e) {
          return void 0 === this.allowedMarketplaceNames || void 0 !== e?.name && this.allowedMarketplaceNames.has(e.name);
        }
        async listEnabledPlugins(e, t) {
          const r = await this.getEffectiveUserPlugins(),
            n = r.plugins ?? [],
            s = r.marketplaces ?? [],
            o = [],
            i = [],
            a = new Map(),
            c = async (e, t) => {
              const r = `${e}\0${t}`;
              let n = a.get(r);
              if (!n) {
                const s = Li(this.extraGitConfig),
                  o = this.sparsePluginClones ? 3e4 : void 0,
                  i = e.startsWith("git@") || e.startsWith("ssh://") ? null : ka(e),
                  c = async (e, r) => {
                    const n = {};
                    return r && (n.sshBatchMode = !0), void 0 !== s && (n.extraGitConfig = s), void 0 !== o && (n.timeoutMs = o), (Object.keys(n).length > 0 ? await Hi(e, t, n) : await Hi(e, t)).fullSha;
                  };
                if (null !== i) try {
                  n = await c(i, !0);
                } catch (t) {
                  if (this.sparsePluginClones && Na(t)) throw t;
                  n = await c(e, !1);
                } else n = await c(e, !1);
                a.set(r, n);
              }
              return n;
            },
            l = async e => {
              const {
                preferredGitUrl: t,
                sourceGitUrl: r,
                gitRef: n,
                pluginId: s
              } = e;
              if (t !== r) {
                void 0 !== this.awaitAuthReady && (await this.awaitAuthReady());
                const e = `${t}\0${n}`,
                  o = !a.has(e);
                let i;
                o && this.pluginLogger.increment("marketplace.origin_distribution.fetch", 1);
                try {
                  i = {
                    sha: await c(t, n),
                    gitUrl: t
                  };
                } catch (e) {
                  o && this.pluginLogger.increment("marketplace.origin_distribution.fetch.error", 1), this.pluginLogger.captureException(e, {
                    error_type: "distribution_url_fallback"
                  }), this.pluginLogger.log("warn", `Distribution mirror ${t}@${n} unavailable (not synced yet or unreachable); falling back to source ${r}`, {
                    pluginId: s,
                    preferredGitUrl: t,
                    sourceGitUrl: r,
                    gitRef: n,
                    error: String(e)
                  });
                }
                if (void 0 !== i) {
                  if (o) try {
                    this.pluginLogger.log("info", `Resolved plugin ${s} from Origin distribution mirror ${t}@${n}`, {
                      pluginId: s,
                      preferredGitUrl: t,
                      gitRef: n
                    });
                  } catch {}
                  return i;
                }
              }
              return {
                sha: await c(r, n),
                gitUrl: r
              };
            };
          for (const e of n) {
            if (!e.isEnabled || !e.plugin?.name) continue;
            const t = e.plugin,
              r = Ha(t, s);
            if (!this.isMarketplaceAllowed(r)) {
              this.pluginLogger.log("info", `Skipping plugin ${t.name} because marketplace ${r?.name ?? "<none>"} is not allowed`, {
                pluginId: t.name,
                marketplaceName: r?.name,
                allowedMarketplaceNames: void 0 !== this.allowedMarketplaceNames ? Array.from(this.allowedMarketplaceNames) : void 0
              });
              continue;
            }
            const n = Wa({
                name: t.name,
                pluginId: void 0 !== t.id ? String(t.id) : t.name ?? ""
              }),
              a = n;
            if (!t.gitUrl) {
              if (!this.enableInlinePlugins) {
                this.pluginLogger.log("info", `Skipping plugin ${n} without gitUrl (enableInlinePlugins=false)`, {
                  pluginId: a
                });
                continue;
              }
              const s = e.inlineContentJson;
              if (!s) {
                this.pluginLogger.log("info", `Skipping DB-inline plugin ${n}: no inline content provided`, {
                  pluginId: a
                });
                continue;
              }
              const i = (0, E.createHash)("sha256").update(`${t.id ?? "0"}:${t.updatedAt ?? "0"}`).digest("hex").slice(0, 40),
                c = r?.name ? {
                  id: void 0 !== r.id ? `${r.name}-${r.id}` : `${r.name}-inline`,
                  name: r.name
                } : void 0;
              this.pluginLogger.log("info", `BackendMarketplaceClient: Adding DB-inline plugin: ${a}`, {
                pluginId: a,
                marketplaceId: c?.id ?? "unknown",
                version: i
              }), o.push({
                pluginId: a,
                pluginDbId: void 0 !== t.id ? String(t.id) : void 0,
                configuredVariables: e.configuredVariables,
                isTeamRequired: e.isTeamRequired,
                name: n,
                version: i,
                downloadUrl: `inline://${t.id ?? a}`,
                marketplaceDbId: void 0 !== r?.id ? String(r.id) : void 0,
                marketplace: c,
                inlineContentJson: s
              });
              continue;
            }
            const c = t.gitUrl,
              u = Ka(c, r),
              d = Ya(e, s),
              p = Ni(t, d),
              m = r?.gitRef ?? d;
            let h,
              f,
              g = u;
            try {
              if (void 0 !== p) h = `release/${p.releaseTag}`;else {
                const e = await l({
                  preferredGitUrl: u,
                  sourceGitUrl: c,
                  gitRef: d,
                  pluginId: a
                });
                h = e.sha, g = e.gitUrl;
              }
            } catch (e) {
              this.pluginLogger.captureException(e, {
                error_type: "resolve_version_sha"
              }), this.pluginLogger.log("error", `Failed to resolve version for plugin ${n}@${d}, skipping plugin`, {
                pluginId: a,
                ref: d,
                error: String(e)
              });
              const s = e instanceof Error ? e.message : String(e);
              i.push({
                pluginName: n,
                pluginId: a,
                pluginDbId: void 0 !== t.id ? String(t.id) : void 0,
                marketplaceName: r?.name,
                errorMessage: s,
                errorType: /timed?\s*out/i.test(s) ? "timeout" : "clone"
              });
              continue;
            }
            f = void 0 !== p ? tc({
              repo: p.releaseRepo,
              asset: p.releaseAsset,
              tag: p.releaseTag
            }) : Xa(g, d, t.gitPath ?? void 0);
            const y = Va(r);
            let w = y,
              v = r?.gitUrl,
              _ = m;
            if (r?.gitUrl && y) {
              const e = oc(c, r.gitUrl),
                t = e ? g : y,
                s = e ? c : r.gitUrl,
                o = e ? d : m;
              v = s;
              try {
                const e = await l({
                  preferredGitUrl: t,
                  sourceGitUrl: s,
                  gitRef: o,
                  pluginId: a
                });
                _ = e.sha, w = e.gitUrl;
              } catch (e) {
                this.pluginLogger.captureException(e, {
                  error_type: "resolve_marketplace_cache_ref"
                }), this.pluginLogger.log("warn", `Failed to resolve marketplace cache ref for plugin ${n} from ${t}@${o}, falling back to raw ref`, {
                  pluginId: a,
                  cacheRepoUrl: t,
                  cacheRef: o,
                  error: String(e)
                }), w = s;
              }
            }
            const b = r?.name ? {
                id: void 0 !== r.id ? `${r.name}-${r.id}` : `${r.name}-${encodeURIComponent(r.gitUrl ?? "project")}`,
                name: r.name,
                ...(w && {
                  gitUrl: w,
                  gitRef: _
                })
              } : void 0,
              S = void 0 === p && (g !== c || w !== v) ? {
                downloadUrl: Xa(c, d, t.gitPath ?? void 0),
                marketplaceGitUrl: v
              } : void 0;
            this.pluginLogger.log("info", `BackendMarketplaceClient: Adding enabled plugin: ${a} from ${_} at ${t.gitPath}`, {
              pluginId: a,
              marketplaceId: b?.id ?? "unknown",
              gitPath: t.gitPath ?? void 0,
              gitRef: _
            }), o.push({
              pluginId: a,
              pluginDbId: void 0 !== t.id ? String(t.id) : void 0,
              configuredVariables: e.configuredVariables,
              isTeamRequired: e.isTeamRequired,
              name: n,
              version: h,
              downloadUrl: f,
              marketplaceDbId: void 0 !== r?.id ? String(r.id) : void 0,
              marketplace: b,
              gitPath: t.gitPath ?? void 0,
              isOriginBacked: void 0 === p && g !== c || void 0,
              originSourceFallback: S
            });
          }
          return {
            plugins: o,
            listFailures: i
          };
        }
        isDirectInstallSameFetch(e) {
          const t = e.marketplace;
          if (!t?.gitUrl || !t.gitRef) return !1;
          const r = Za(e.downloadUrl);
          return !!r && !!oc(r.gitUrl, t.gitUrl) && (r.ref === t.gitRef || e.version === t.gitRef);
        }
        async installPlugin(e, t) {
          if (e.inlineContentJson) await async function (e) {
            const {
                targetDir: t,
                inlineContentJson: r,
                pluginName: n
              } = e,
              s = JSON.parse(r);
            await (0, ve.mkdir)(t, {
              recursive: !0
            });
            const o = {};
            if (s.rules && s.rules.length > 0) {
              const e = (0, I.join)(t, "rules");
              await (0, ve.mkdir)(e, {
                recursive: !0
              });
              const r = [];
              for (const t of s.rules) {
                if (!t.content) continue;
                if (!1 === t.isActive) continue;
                const n = `${(0, Fe.Nz)(t.name)}.md`,
                  s = [];
                s.push(`description: ${Ta(t.name)}`), t.globs && t.globs.length > 0 && s.push(`globs: ${Ta(t.globs.join(", "))}`), s.push(`alwaysApply: ${!0 === t.isRequired}`);
                const o = `---\n${s.join("\n")}\n---\n\n`;
                await (0, ve.writeFile)((0, I.join)(e, n), o + t.content, "utf-8"), r.push(`rules/${n}`);
              }
              r.length > 0 && (o.rules = r);
            }
            if (s.commands && s.commands.length > 0) {
              const e = (0, I.join)(t, "commands");
              await (0, ve.mkdir)(e, {
                recursive: !0
              });
              const r = [];
              for (const t of s.commands) {
                if (!t.content) continue;
                if (!1 === t.isActive) continue;
                const n = `${(0, Fe.Nz)(t.name)}.md`,
                  s = t.description ? `---\ndescription: ${Ta(t.description)}\n---\n\n` : "";
                await (0, ve.writeFile)((0, I.join)(e, n), s + t.content, "utf-8"), r.push(`commands/${n}`);
              }
              r.length > 0 && (o.commands = r);
            }
            if (s.hooks && s.hooks.length > 0) {
              const e = (0, I.join)(t, "hooks");
              await (0, ve.mkdir)(e, {
                recursive: !0
              });
              const r = {};
              for (const e of s.hooks) {
                const t = e.hookStep;
                t && !1 !== e.isActive && Ia(e) && (r[t] || (r[t] = []), "prompt" === e.hookType ? r[t].push({
                  type: "prompt",
                  prompt: e.promptContent ?? "",
                  ...(e.promptModel ? {
                    model: e.promptModel
                  } : {})
                }) : r[t].push({
                  type: "command",
                  command: e.scriptContent ?? ""
                }));
              }
              await (0, ve.writeFile)((0, I.join)(e, "hooks.json"), JSON.stringify({
                version: 1,
                hooks: r
              }, null, 2), "utf-8");
            }
            if (s.mcpServers && s.mcpServers.length > 0) {
              const e = {};
              for (const t of s.mcpServers) t.config && (e[t.name] = t.config);
              Object.keys(e).length > 0 && (await (0, ve.writeFile)((0, I.join)(t, ".mcp.json"), JSON.stringify({
                mcpServers: e
              }, null, 2), "utf-8"));
            }
            const i = {
                name: n,
                ...o
              },
              a = (0, I.join)(t, ".cursor-plugin");
            await (0, ve.mkdir)(a, {
              recursive: !0
            }), await (0, ve.writeFile)((0, I.join)(a, "plugin.json"), JSON.stringify(i, null, 2), "utf-8");
          }({
            targetDir: t,
            inlineContentJson: e.inlineContentJson,
            pluginName: e.name
          });else {
            e.isOriginBacked && void 0 !== this.awaitAuthReady && (await this.awaitAuthReady());
            try {
              return void (await this.installFromEntryUrls(e, t));
            } catch (r) {
              const n = function (e) {
                const t = e.originSourceFallback;
                if (void 0 === t) return;
                let r = e.marketplace;
                if (void 0 !== r) if (void 0 !== t.marketplaceGitUrl) r = {
                  ...r,
                  gitUrl: t.marketplaceGitUrl
                };else {
                  const {
                    gitUrl: e,
                    gitRef: t,
                    ...n
                  } = r;
                  r = n;
                }
                return {
                  ...e,
                  downloadUrl: t.downloadUrl,
                  marketplace: r,
                  isOriginBacked: void 0,
                  originSourceFallback: void 0
                };
              }(e);
              if (void 0 === n) throw r;
              this.pluginLogger.captureException(r, {
                error_type: "install_plugin_from_origin_distribution"
              }), this.pluginLogger.log("warn", `Failed to install plugin ${e.name} from the Origin distribution mirror, falling back to the source repo`, {
                pluginId: e.pluginId,
                version: e.version,
                sourceDownloadUrl: n.downloadUrl,
                sourceMarketplaceGitUrl: n.marketplace?.gitUrl,
                error: String(r)
              }), this.pluginLogger.increment("marketplace.origin_distribution.install.source_fallback", 1), await (0, ve.rm)(t, {
                recursive: !0,
                force: !0
              });
              try {
                await this.installFromEntryUrls(n, t);
              } catch (e) {
                throw this.pluginLogger.increment("marketplace.origin_distribution.install.source_fallback.error", 1), e;
              }
            }
          }
        }
        async installFromEntryUrls(e, t) {
          if (!(null !== rc(e.downloadUrl))) try {
            if (await this.tryInstallFromMarketplaceCache(e, t)) return void this.emitOriginLoadIfApplicable(e);
          } catch (t) {
            if (this.pluginLogger.captureException(t, {
              error_type: "install_plugin_from_marketplace_cache"
            }), this.sparsePluginClones && this.isDirectInstallSameFetch(e) && Na(t)) throw this.pluginLogger.log("warn", `Failed to install plugin ${e.name} from marketplace cache; skipping direct install fallback because it would repeat the identical fetch`, {
              pluginId: e.pluginId,
              version: e.version,
              error: String(t)
            }), t;
            this.pluginLogger.log("warn", `Failed to install plugin ${e.name} from marketplace cache, falling back to direct install`, {
              pluginId: e.pluginId,
              version: e.version,
              error: String(t)
            });
          }
          await uc(e, t, this.pluginLogger, Li(this.extraGitConfig), {
            githubToken: this.githubToken,
            sparsePluginClones: this.sparsePluginClones
          }), this.emitOriginLoadIfApplicable(e);
        }
        emitOriginLoadIfApplicable(e) {
          if (e.isOriginBacked) try {
            this.pluginLogger.increment("marketplace.origin_distribution.load", 1), this.pluginLogger.log("info", `Loaded plugin ${e.pluginId} from Origin distribution (fetch complete)`, {
              pluginId: e.pluginId
            });
          } catch {}
        }
        async prewarmMarketplaceClones(e) {
          const t = this.marketplaceCache;
          if (!t) return;
          const r = new Map();
          for (const t of e) {
            const e = t.marketplace;
            if (!e?.gitUrl) continue;
            const n = e.gitRef ?? "main",
              s = `${e.id}\0${e.gitUrl}\0${n}`;
            let o = r.get(s);
            void 0 === o && (o = {
              marketplaceId: e.id,
              gitUrl: e.gitUrl,
              gitRef: n,
              gitPaths: []
            }, r.set(s, o)), t.gitPath && o.gitPaths.push(t.gitPath);
          }
          for (const e of r.values()) {
            const r = ea(e.gitPaths),
              n = performance.now();
            try {
              await t.ensureCloned(e.marketplaceId, e.gitUrl, e.gitRef, this.pluginLogger, {
                materialize: r
              }), this.pluginLogger.log("info", `Prewarmed marketplace clone ${e.gitUrl}@${e.gitRef} for ${e.gitPaths.length} plugin directories`, {
                marketplaceId: e.marketplaceId,
                gitUrl: e.gitUrl,
                gitRef: e.gitRef,
                requestedDirs: e.gitPaths.length,
                materialize: "all" === r ? "all" : r.length
              }), this.pluginLogger.increment("marketplace_cache_manager.prewarm.success", 1, {
                materialize: "all" === r ? "all" : "dirs"
              });
            } catch (t) {
              this.pluginLogger.captureException(t, {
                error_type: "prewarm_marketplace_clone"
              }), this.pluginLogger.log("warn", `Failed to prewarm marketplace clone ${e.gitUrl}@${e.gitRef}; falling back to per-plugin materialization`, {
                marketplaceId: e.marketplaceId,
                gitUrl: e.gitUrl,
                gitRef: e.gitRef,
                error: String(t)
              }), this.pluginLogger.increment("marketplace_cache_manager.prewarm.error", 1);
            }
            this.pluginLogger.distribution("marketplace_cache_manager.prewarm.duration", performance.now() - n);
          }
        }
        async tryInstallFromMarketplaceCache(e, t) {
          const r = this.marketplaceCache,
            n = e.marketplace;
          if (!r || !n || !n.gitUrl) return this.pluginLogger.log("info", "No marketplace cache or marketplace metadata, skipping cache check", {
            pluginId: e.pluginId,
            name: e.name,
            version: e.version,
            marketplaceId: e.marketplace?.id
          }), !1;
          const s = await r.ensureCloned(n.id, n.gitUrl, n.gitRef ?? "main", this.pluginLogger, {
              materialize: e.gitPath ? ea([e.gitPath]) : []
            }),
            o = e.gitPath ?? (await r.resolvePluginPath(s, e.name));
          if (!o) return this.pluginLogger.log("info", "No git path found for plugin, skipping cache check", {
            pluginId: e.pluginId,
            name: e.name,
            version: e.version,
            marketplaceId: e.marketplace?.id
          }), !1;
          void 0 === e.gitPath && (await r.ensureMaterialized(s, ea([o]), this.pluginLogger));
          const i = r.getPluginDir(s, o);
          return await r.copyPluginToDir(i, t), !0;
        }
        async discoverMarketplacePlugins(e, t, r) {
          const n = this.marketplaceCache;
          if (!n) throw new Error("discoverMarketplacePlugins requires a MarketplaceCacheManager (marketplaceCacheRoot)");
          const s = await n.ensureCloned(e, t, r, this.pluginLogger, {
            materialize: []
          });
          return n.discoverPlugins(s);
        }
      }
      function pc(e, t, r, n, s) {
        return new dc(e, t, r, n, s);
      }
      var mc = r(73136),
        hc = r(91022),
        fc = r(60896);
      function gc(e) {
        return e.replace(/\\/g, "/").replace(/\/+$/, "") || "/";
      }
      function yc(e, t, r, n) {
        const s = e?.plugins;
        if (!s || "object" != typeof s) return [];
        const o = t?.enabledPlugins ?? {},
          i = {};
        r?.enabledPlugins && Object.assign(i, r.enabledPlugins);
        const a = void 0 !== n ? gc(n) : void 0,
          c = new Set(),
          l = [];
        for (const [e, t] of Object.entries(s)) {
          if (!Array.isArray(t) || 0 === t.length) continue;
          if (void 0 !== a && !1 === i[e]) continue;
          let r;
          void 0 !== a && (r = t.find(t => {
            if (!("project" === t.scope || "local" === t.scope) || !t.projectPath) return !1;
            return gc(t.projectPath) === a && !0 === i[e];
          })), r || !0 !== o[e] || (r = t.find(e => "user" === e.scope)), r?.installPath && !c.has(e) && (l.push({
            pluginId: e,
            installPath: r.installPath
          }), c.add(e));
        }
        return l;
      }
      function wc(e) {
        return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
      }
      var vc,
        _c,
        bc,
        Sc,
        kc,
        xc,
        Ec,
        Ic,
        Tc,
        Cc,
        Pc,
        Ac,
        Rc,
        Mc,
        Jc,
        Oc,
        Bc,
        Dc,
        qc,
        Nc,
        Fc,
        Uc,
        Lc,
        $c,
        jc,
        Gc,
        zc,
        Wc,
        Hc,
        Kc,
        Vc,
        Yc,
        Qc,
        Xc,
        Zc,
        el,
        tl,
        rl,
        nl,
        sl,
        ol,
        il,
        al,
        cl,
        ll = {},
        ul = {},
        dl = {};
      function pl() {
        if (vc) return dl;
        function e(e) {
          return null == e;
        }
        return vc = 1, dl.isNothing = e, dl.isObject = function (e) {
          return "object" == typeof e && null !== e;
        }, dl.toArray = function (t) {
          return Array.isArray(t) ? t : e(t) ? [] : [t];
        }, dl.repeat = function (e, t) {
          let r = "";
          for (let n = 0; n < t; n += 1) r += e;
          return r;
        }, dl.isNegativeZero = function (e) {
          return 0 === e && Number.NEGATIVE_INFINITY === 1 / e;
        }, dl.extend = function (e, t) {
          if (t) {
            const r = Object.keys(t);
            for (let n = 0, s = r.length; n < s; n += 1) {
              const s = r[n];
              e[s] = t[s];
            }
          }
          return e;
        }, dl;
      }
      function ml() {
        if (bc) return _c;
        function e(e, t) {
          let r = "";
          const n = e.reason || "(unknown reason)";
          return e.mark ? (e.mark.name && (r += 'in "' + e.mark.name + '" '), r += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (r += "\n\n" + e.mark.snippet), n + " " + r) : n;
        }
        function t(t, r) {
          Error.call(this), this.name = "YAMLException", this.reason = t, this.mark = r, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
        }
        return bc = 1, t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = function (t) {
          return this.name + ": " + e(this, t);
        }, _c = t;
      }
      function hl() {
        if (Ec) return xc;
        Ec = 1;
        const e = ml(),
          t = ["kind", "multi", "resolve", "construct", "instanceOf", "predicate", "represent", "representName", "defaultStyle", "styleAliases"],
          r = ["scalar", "sequence", "mapping"];
        return xc = function (n, s) {
          if (s = s || {}, Object.keys(s).forEach((function (r) {
            if (-1 === t.indexOf(r)) throw new e('Unknown option "' + r + '" is met in definition of "' + n + '" YAML type.');
          })), this.options = s, this.tag = n, this.kind = s.kind || null, this.resolve = s.resolve || function () {
            return !0;
          }, this.construct = s.construct || function (e) {
            return e;
          }, this.instanceOf = s.instanceOf || null, this.predicate = s.predicate || null, this.represent = s.represent || null, this.representName = s.representName || null, this.defaultStyle = s.defaultStyle || null, this.multi = s.multi || !1, this.styleAliases = function (e) {
            const t = {};
            return null !== e && Object.keys(e).forEach((function (r) {
              e[r].forEach((function (e) {
                t[String(e)] = r;
              }));
            })), t;
          }(s.styleAliases || null), -1 === r.indexOf(this.kind)) throw new e('Unknown kind "' + this.kind + '" is specified for "' + n + '" YAML type.');
        };
      }
      function fl() {
        if (Tc) return Ic;
        Tc = 1;
        const e = ml(),
          t = hl();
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
        return n.prototype.extend = function (s) {
          let o = [],
            i = [];
          if (s instanceof t) i.push(s);else if (Array.isArray(s)) i = i.concat(s);else {
            if (!s || !Array.isArray(s.implicit) && !Array.isArray(s.explicit)) throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
            s.implicit && (o = o.concat(s.implicit)), s.explicit && (i = i.concat(s.explicit));
          }
          o.forEach((function (r) {
            if (!(r instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
            if (r.loadKind && "scalar" !== r.loadKind) throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
            if (r.multi) throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
          })), i.forEach((function (r) {
            if (!(r instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
          }));
          const a = Object.create(n.prototype);
          return a.implicit = (this.implicit || []).concat(o), a.explicit = (this.explicit || []).concat(i), a.compiledImplicit = r(a, "implicit"), a.compiledExplicit = r(a, "explicit"), a.compiledTypeMap = function () {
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
        }, Ic = n;
      }
      function gl() {
        if (Pc) return Cc;
        Pc = 1;
        const e = hl();
        return Cc = new e("tag:yaml.org,2002:str", {
          kind: "scalar",
          construct: function (e) {
            return null !== e ? e : "";
          }
        });
      }
      function yl() {
        if (Rc) return Ac;
        Rc = 1;
        const e = hl();
        return Ac = new e("tag:yaml.org,2002:seq", {
          kind: "sequence",
          construct: function (e) {
            return null !== e ? e : [];
          }
        });
      }
      function wl() {
        if (Jc) return Mc;
        Jc = 1;
        const e = hl();
        return Mc = new e("tag:yaml.org,2002:map", {
          kind: "mapping",
          construct: function (e) {
            return null !== e ? e : {};
          }
        });
      }
      function vl() {
        if (Bc) return Oc;
        Bc = 1;
        const e = fl();
        return Oc = new e({
          explicit: [gl(), yl(), wl()]
        });
      }
      function _l() {
        if (qc) return Dc;
        qc = 1;
        const e = hl();
        return Dc = new e("tag:yaml.org,2002:null", {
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
        });
      }
      function bl() {
        if (Fc) return Nc;
        Fc = 1;
        const e = hl();
        return Nc = new e("tag:yaml.org,2002:bool", {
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
        });
      }
      function Sl() {
        if (Lc) return Uc;
        Lc = 1;
        const e = pl(),
          t = hl();
        function r(e) {
          return e >= 48 && e <= 55;
        }
        function n(e) {
          return e >= 48 && e <= 57;
        }
        function s(e) {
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
        return Uc = new t("tag:yaml.org,2002:int", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            const t = e.length;
            let o = 0,
              i = !1;
            if (!t) return !1;
            let a = e[o];
            if ("-" !== a && "+" !== a || (a = e[++o]), "0" === a) {
              if (o + 1 === t) return !0;
              if (a = e[++o], "b" === a) {
                for (o++; o < t; o++) {
                  if (a = e[o], "0" !== a && "1" !== a) return !1;
                  i = !0;
                }
                return i && isFinite(s(e));
              }
              if ("x" === a) {
                for (o++; o < t; o++) {
                  if (!((c = e.charCodeAt(o)) >= 48 && c <= 57 || c >= 65 && c <= 70 || c >= 97 && c <= 102)) return !1;
                  i = !0;
                }
                return i && isFinite(s(e));
              }
              if ("o" === a) {
                for (o++; o < t; o++) {
                  if (!r(e.charCodeAt(o))) return !1;
                  i = !0;
                }
                return i && isFinite(s(e));
              }
            }
            for (var c; o < t; o++) {
              if (!n(e.charCodeAt(o))) return !1;
              i = !0;
            }
            return !!i && isFinite(s(e));
          },
          construct: function (e) {
            return s(e);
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
        });
      }