var Td = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Cd = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const Pd = (0, E.h)("builtin-skills-sync");
      function Ad() {
        return vr((0, fe.homedir)()).dirPath;
      }
      function Rd(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e);
      }
      function Md(e) {
        for (const t of Object.keys(e.resources ?? {})) if (0 === t.length || t.includes("\\") || t.includes("\0") || s.posix.isAbsolute(t) || s.posix.normalize(t) !== t || t.split("/").includes("..") || "SKILL.md" === s.posix.basename(t) || !t.endsWith(".md")) throw new Error(`Unsafe managed skill resource path: ${JSON.stringify(t)}`);
      }
      function Jd(e) {
        const t = (0, cr.be)(e.content),
          r = Rd(t.data) ? t.data : {};
        return (0, cr.Ib)(`${t.content.trim()}\n`, function (e, t) {
          const r = {
            ...(t ?? {}),
            name: e.id,
            description: e.description
          };
          delete r.disabledEnvironments, e.disableModelInvocation ? r["disable-model-invocation"] = !0 : delete r["disable-model-invocation"], e.environments && e.environments.length > 0 ? r.environments = e.environments : delete r.environments, e.disabledEnvironments && e.disabledEnvironments.length > 0 ? r["disabled-environments"] = e.disabledEnvironments : delete r["disabled-environments"];
          const n = {
            ...(Rd(r.metadata) ? r.metadata : {})
          };
          return delete n.environments, delete n.disabledEnvironments, delete n["disabled-environments"], Object.keys(n).length > 0 ? r.metadata = n : delete r.metadata, r;
        }(e, r));
      }
      async function Od(e, t, r) {
        const o = (0, s.join)(t, r.id),
          i = (0, s.join)(o, "SKILL.md"),
          a = r.fileContent,
          c = Object.keys(r.resources),
          l = await Bd(o);
        if (c.length > 0 || l.length > 0) {
          const e = new Map([["SKILL.md", a], ...Object.entries(r.resources)]),
            i = new Set(["SKILL.md", ...l]);
          if (i.size === e.size && [...e.keys()].every(e => i.has(e))) {
            let t = !0;
            for (const [r, i] of e) try {
              if ((await (0, n.readFile)((0, s.join)(o, ...r.split("/")), "utf-8")) !== i) {
                t = !1;
                break;
              }
            } catch {
              t = !1;
              break;
            }
            if (t) return !1;
          }
          return await async function (e, t) {
            const r = (0, s.join)(e, t.id),
              o = await (0, n.mkdtemp)((0, s.join)(e, `.${t.id}-staging-`)),
              i = `${o}-backup`;
            let a = !1;
            try {
              await (0, n.writeFile)((0, s.join)(o, "SKILL.md"), t.fileContent, "utf-8");
              for (const [e, r] of Object.entries(t.resources)) {
                const t = (0, s.join)(o, ...e.split("/"));
                await (0, n.mkdir)((0, s.dirname)(t), {
                  recursive: !0
                }), await (0, n.writeFile)(t, r, "utf-8");
              }
              try {
                await (0, n.rename)(r, i), a = !0;
              } catch (e) {
                if (!(e instanceof Error) || "ENOENT" !== e.code) throw e;
              }
              try {
                await (0, n.rename)(o, r);
              } catch (e) {
                throw a && (await (0, n.rename)(i, r), a = !1), e;
              }
              a && (await (0, n.rm)(i, {
                recursive: !0,
                force: !0
              }), a = !1);
            } finally {
              await (0, n.rm)(o, {
                recursive: !0,
                force: !0
              });
            }
          }(t, r), !0;
        }
        try {
          if ((await (0, n.readFile)(i, "utf-8")) === a) return !1;
        } catch (t) {
          t instanceof Error && "ENOENT" === t.code || Pd.warn(e, "Unexpected error reading skill file", {
            skillId: r.id,
            error: String(t)
          });
        }
        return await (0, n.mkdir)(o, {
          recursive: !0
        }), await (0, n.writeFile)(i, a, "utf-8"), !0;
      }
      async function Bd(e, t = "") {
        const r = t ? (0, s.join)(e, ...t.split("/")) : e;
        let o;
        try {
          o = await (0, n.readdir)(r, {
            withFileTypes: !0
          });
        } catch (e) {
          if (e instanceof Error && "ENOENT" === e.code) return [];
          throw e;
        }
        const i = [];
        for (const r of o) {
          const n = t ? `${t}/${r.name}` : r.name;
          r.isDirectory() ? i.push(...(await Bd(e, n))) : r.isFile() && r.name.endsWith(".md") && "SKILL.md" !== n && i.push(n);
        }
        return i;
      }
      async function Dd(e, t) {
        try {
          return (await (0, n.readdir)(t, {
            withFileTypes: !0
          })).filter(e => e.isDirectory() && !e.name.startsWith(".")).map(e => e.name);
        } catch (r) {
          return r instanceof Error && "ENOENT" === r.code || Pd.warn(e, "Failed to list skills directory, skipping cleanup", {
            skillDir: t,
            error: String(r)
          }), [];
        }
      }
      async function qd(e, t = {}) {
        const r = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const i = Td(r, (0, I.VI)(e.withName("syncBuiltinSkills")), !1).ctx,
            a = Date.now(),
            c = Ad();
          await (0, n.mkdir)(c, {
            recursive: !0
          });
          const [l, u] = await Promise.all([xd(c, i), Dd(i, c)]),
            d = l.lastInventoryAt;
          (void 0 === d || a - d >= 864e5) && (await async function (e, t, r, n) {
            try {
              const o = await Promise.all(r.map(async e => {
                const r = (0, s.join)(t, e),
                  [o, i] = await Promise.all([Nd((0, s.join)(r, "SKILL.md")), "canvas" === e ? Nd((0, s.join)(r, "sdk")) : Promise.resolve(!1)]);
                return {
                  skill_id: e,
                  has_skill_md: o,
                  has_sdk_dir: i,
                  last_synced_at: n.skills[e]?.lastSyncedAt ?? null
                };
              }));
              Pd.info(e, "managed_skills.startup_inventory", {
                skills_on_disk: o,
                manifest_present: Object.keys(n.skills).length > 0
              });
            } catch (t) {
              Pd.warn(e, "Failed to emit managed skills startup inventory", {
                error: String(t)
              });
            }
          }(i, c, u, l), l.lastInventoryAt = a);
          const p = new Map();
          for (const e of t.managedSkills ?? []) (o = e.id) && o === o.trim() && !(o.includes("..") || o.includes("/") || o.includes("\\")) ? p.set(e.id, e) : Pd.warn(i, "Skipping managed skill with unsafe id", {
            skillId: e.id
          });
          const m = new Set([...p.keys(), ...u]);
          let h = 0,
            f = 0;
          const g = [];
          for (const e of m) try {
            const t = p.get(e),
              r = l.skills[e],
              o = r ? a - r.lastSyncedAt : 0,
              d = void 0 !== r && o > 2592e5,
              m = void 0 !== t && (0, or.r6M)(t, "local"),
              y = void 0 !== t && !m,
              w = void 0 !== r || u.includes(e);
            if (t && !1 !== t.enabled && m) {
              Md(t);
              (await Od(i, c, {
                id: e,
                fileContent: Jd(t),
                resources: t.resources ?? {}
              })) ? h++ : f++, Ed(l, e, a);
            } else if (!1 === t?.enabled || y || d) {
              const o = !1 === t?.enabled ? "enabled_false" : y ? "environment_ineligible" : "grace_expired";
              await (0, n.rm)((0, s.join)(c, e), {
                recursive: !0,
                force: !0
              }), Id(l, e), w && (g.push(e), Pd.info(i, "managed_skills.removed", {
                skill_id: e,
                reason: o,
                server_enabled: t?.enabled ?? null,
                had_manifest_entry: void 0 !== r,
                last_synced_ms_ago: r ? a - r.lastSyncedAt : null
              }));
            } else r || Ed(l, e, a);
          } catch (t) {
            Pd.warn(i, "Failed to apply skill, will retry next sync", {
              skillId: e,
              error: String(t)
            });
          }
          try {
            await async function (e, t) {
              const r = (0, s.join)(e, ".sync-manifest.json.tmp"),
                o = (0, s.join)(e, kd);
              await (0, n.mkdir)(e, {
                recursive: !0
              }), await (0, n.writeFile)(r, JSON.stringify(t, null, 2), "utf-8"), await (0, n.rename)(r, o);
            }(c, l);
          } catch (e) {
            !function (e) {
              if (e instanceof Error && "ENOENT" === e.code) return !0;
              const t = String(e);
              return t.includes("ENOENT") || t.includes("no such file or directory");
            }(e) ? Pd.warn(i, "Failed to persist sync manifest", {
              skillDir: c,
              error: String(e)
            }) : Pd.debug(i, "Skipped persisting sync manifest, path removed concurrently", {
              skillDir: c,
              error: String(e)
            });
          }
          return {
            synced: h,
            upToDate: f,
            removed: g
          };
        } catch (e) {
          r.error = e, r.hasError = !0;
        } finally {
          Cd(r);
        }
        var o;
      }
      async function Nd(e) {
        try {
          return await (0, n.stat)(e), !0;
        } catch (e) {
          const t = e.code;
          if ("ENOENT" === t || "ENOTDIR" === t) return !1;
          throw e;
        }
      }
      (0, E.h)("managed-skills-sync");
      class Fd {
        constructor(e) {
          this.pluginsService = e;
        }
        async getPluginCommands() {
          const e = await this.pluginsService.reload(),
            t = [];
          for (const o of e) {
            const e = (0, or.xJd)(o.identifier),
              i = (r = o.displayName, n = o.identifier, r || n.sourceInfo.name),
              a = (0, or.R3Q)(o.identifier),
              c = (0, or.iUy)(o.identifier),
              l = o.installPath;
            for (const r of o.commands) t.push({
              filename: (0, s.basename)(r.path),
              name: r.name,
              description: r.description,
              argumentHint: r.argumentHint,
              content: r.content,
              filePath: (0, s.join)(l, r.path),
              pluginId: e,
              pluginName: i,
              marketplace: a,
              marketplaceId: c,
              pluginSource: o.identifier.source
            });
          }
          var r, n;
          return t;
        }
      }
      class Ud {
        constructor(e) {
          this.pluginsService = e;
        }
        async getPluginHooks(e) {
          const t = !1 === e?.forceReload ? await this.pluginsService.getAllEnabledPlugins() : await this.pluginsService.reload(),
            r = [],
            n = [];
          for (const e of t) {
            const t = e.hooks;
            t && ("config" in t ? r.push({
              pluginKey: (0, or.s4m)(e.identifier),
              installPath: e.installPath,
              config: t.config,
              sourcePath: t.sourcePath,
              plugin: (0, or.dBY)(e.identifier),
              marketplace: (0, or.R3Q)(e.identifier),
              pluginId: (0, or.xJd)(e.identifier),
              marketplaceId: (0, or.iUy)(e.identifier)
            }) : n.push(t.error));
          }
          return {
            hooks: r,
            errors: n
          };
        }
      }
      function Ld(e) {
        try {
          const t = new URL(e),
            r = new URL(t.pathname, t.origin);
          return r.search = t.search, r.pathname.endsWith("/") && r.pathname.length > 1 && (r.pathname = r.pathname.slice(0, -1)), "/" === r.pathname ? r.origin + r.search : r.toString();
        } catch {
          return e.toLowerCase().trim();
        }
      }
      class $d {
        constructor(e) {
          this.pluginsService = e;
        }
        async getPluginMcpServers() {
          const e = await this.pluginsService.reload(),
            t = [];
          for (const r of e) {
            const e = "marketplace" in r.identifier.sourceInfo ? r.identifier.sourceInfo.marketplace : void 0,
              n = "marketplaceDbId" in r.identifier.sourceInfo ? r.identifier.sourceInfo.marketplaceDbId : void 0,
              s = r.identifier.sourceInfo.name,
              o = "pluginDbId" in r.identifier.sourceInfo ? r.identifier.sourceInfo.pluginDbId : void 0,
              i = r.mcpConfig;
            i && t.push(...(0, or.Iqv)(i, e, n, s, o, r.identifier.source));
          }
          return function (e) {
            const t = [],
              r = new Set();
            for (const n of e) {
              if ("streamableHttp" !== n.type || !n.url) {
                t.push(n);
                continue;
              }
              const e = Ld(n.url);
              r.has(e) || (r.add(e), t.push(n));
            }
            return t;
          }(t);
        }
      }
      var jd = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Gd = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function zd(e, t) {
        if (void 0 === e) return [];
        return (Array.isArray(e) ? e : [e]).map(e => ({
          ...e,
          userHomeDir: t
        }));
      }
      class Wd {
        constructor(e, t, r, n, s, o) {
          this.workspacePaths = e, this.userHomeDirectory = t, this.getSettings = r, this.marketplaceOptions = n, this.localPluginVariablesLookup = o, this.plugins = [], this._loadFailures = [], this._pluginSetIncomplete = !0, this._retainedFromPreviousLoad = 0, this._wasFirstLoad = !0, this.loadedOnce = !1, this._extensionPlugins = new Map(), this._extensionPluginOriginalPaths = new Map(), this.pluginLogger = s ?? or.NzK, this.reload();
        }
        async getAllEnabledPlugins() {
          return await this.ensureLoaded(), [...this.plugins];
        }
        getLoadFailures() {
          return [...this._loadFailures];
        }
        isPluginSetIncomplete() {
          return this._pluginSetIncomplete;
        }
        getLoadDiagnostics() {
          return {
            userHomeDirectory: this.userHomeDirectory,
            pluginsLoaded: this.plugins.length,
            retainedFromPreviousLoad: this._retainedFromPreviousLoad,
            wasFirstLoad: this._wasFirstLoad,
            sourceUnavailable: this._pluginSetIncomplete
          };
        }
        async reload() {
          return this.loadPromise || (this.loadPromise = this.load().then(async e => {
            const t = !this.loadedOnce;
            let r = [];
            try {
              r = await this._reloadExtensionPlugins();
            } catch (e) {
              this.pluginLogger.log("error", `Failed to reload extension plugins after base load success: ${e}`);
            }
            const n = e.sourceUnavailable ? this._retainPluginsMissingFromPartialLoad(e.plugins) : [],
              s = [...e.plugins, ...n],
              o = new Set(s.map(e => e.installPath)),
              i = r.filter(e => !o.has(e.installPath));
            return this.plugins = [...s, ...i], e.sourceUnavailable || (this._loadFailures = e.failures), this._pluginSetIncomplete = e.sourceUnavailable, this._retainedFromPreviousLoad = n.length, this._wasFirstLoad = t, this.loadedOnce = !0, this.pluginLogger.log("info", `Plugins reload completed: ${this.plugins.length} plugins loaded (${i.length} extension, ${n.length} retained), ${e.failures.length} failures`), this.plugins;
          }).catch(async e => {
            const t = !this.loadedOnce;
            this.pluginLogger.log("error", `Failed to load plugins: ${e}`), this._pluginSetIncomplete = !0, this._retainedFromPreviousLoad = 0, this._wasFirstLoad = t;
            try {
              const e = await this._reloadExtensionPlugins(),
                t = new Set(this.plugins.map(e => e.installPath));
              this.plugins = [...this.plugins, ...e.filter(e => !t.has(e.installPath))];
            } catch (e) {
              this.pluginLogger.log("error", `Failed to reload extension plugins after base load failure: ${e}`);
            }
            return this.loadedOnce = !0, this.plugins;
          }).finally(() => {
            this.loadPromise = void 0;
          })), this.loadPromise;
        }
        _retainPluginsMissingFromPartialLoad(e) {
          if (!this.loadedOnce) return [];
          const t = new Set(e.map(or.ICo));
          return this.plugins.filter(e => "extension" !== e.identifier.source && void 0 === e.loadError && e.installPath.length > 0 && !t.has((0, or.ICo)(e)));
        }
        async reloadPlugin(e) {
          this.loadPromise && (await this.loadPromise);
          const t = zd(this.marketplaceOptions, this.userHomeDirectory);
          if (0 === t.length) return;
          if (!(this.getSettings().loadCursorFirstParty ?? t.length > 0)) return;
          const r = t => t.pluginDbId === e.pluginDbId,
            n = e => "cursor-first-party" === e.identifier.source || "cursor-third-party" === e.identifier.source ? e.identifier.sourceInfo : void 0,
            s = t => n(t)?.pluginDbId === e.pluginDbId,
            o = (t, r) => void 0 !== t.pluginDbId ? t.pluginDbId === e.pluginDbId : t.pluginName === r?.name && t.marketplaceName === r?.marketplace;
          let i, a, c;
          for (const l of t) {
            let t;
            try {
              t = await (0, or.FY4)({
                ...l,
                log: l.log ?? this.pluginLogger,
                pluginFilter: r
              });
            } catch (t) {
              this.pluginLogger.log("error", `reloadPlugin: source load failed for ${e.name}: ${t}`);
              continue;
            }
            const u = t.plugins.find(e => s(e) && void 0 === e.loadError);
            if (void 0 !== u) {
              i = u;
              break;
            }
            const d = t.plugins.find(s);
            if (void 0 !== d && void 0 === a) {
              const e = n(d);
              a = d, c = t.failures.find(t => o(t, e));
            }
          }
          if (void 0 === i) {
            if (void 0 !== a) {
              const t = n(a),
                r = {
                  ...(c ?? {
                    pluginName: t?.name ?? e.name,
                    errorMessage: a.loadError ?? "Plugin load failed",
                    errorType: "unknown",
                    ...(void 0 !== t?.marketplace && {
                      marketplaceName: t.marketplace
                    })
                  }),
                  pluginDbId: e.pluginDbId
                };
              this._loadFailures = [...this._loadFailures.filter(e => !o(e, t)), r];
            }
            return;
          }
          const l = this.plugins.findIndex(s);
          if (-1 === l) this.plugins = [...this.plugins, i];else {
            const e = [...this.plugins];
            e[l] = i, this.plugins = e;
          }
          this.loadedOnce = !0;
          const u = n(i);
          return this._loadFailures = this._loadFailures.filter(e => !o(e, u)), i;
        }
        async registerExtensionPlugin({
          path: e,
          extensionId: t
        }) {
          const r = (0, s.resolve)(e),
            o = await (0, n.realpath)(r);
          if (!(await (0, n.stat)(o)).isDirectory()) throw new Error(`Extension plugin path is not a directory: ${o}`);
          const i = fe.homedir();
          if (o.split(s.sep).filter(Boolean).length < 3 || o === i || "/" === o) throw new Error(`Extension plugin path is too broad (must be a specific subdirectory, not root or home): ${o}`);
          for (const [e, r] of this._extensionPlugins) if (e !== t && r.has(o)) throw new Error(`Plugin path ${o} is already registered by extension ${e}`);
          let a = this._extensionPlugins.get(t);
          if (a || (a = new Map(), this._extensionPlugins.set(t, a)), a.has(o)) return void this._rememberExtensionPluginOriginalPath({
            extensionId: t,
            originalPath: r,
            canonicalPath: o
          });
          const c = (0, s.basename)(o),
            l = await this._loadExtensionPluginContent(o, t);
          a.set(o, l), this._rememberExtensionPluginOriginalPath({
            extensionId: t,
            originalPath: r,
            canonicalPath: o
          }), this.pluginLogger.log("info", `Registered extension plugin: ${c} from ${o} (extension: ${t})`);
        }
        async unregisterExtensionPlugin({
          path: e,
          extensionId: t
        }) {
          const r = this._extensionPlugins.get(t);
          if (!r) return !1;
          const o = (0, s.resolve)(e);
          let i;
          try {
            i = await (0, n.realpath)(o);
          } catch {
            const e = this._extensionPluginOriginalPaths.get(t);
            i = e?.get(o) ?? o;
          }
          const a = r.delete(i);
          return 0 === r.size ? (this._extensionPlugins.delete(t), this._extensionPluginOriginalPaths.delete(t)) : a && this._forgetExtensionPluginOriginalPath(t, i), a && this.pluginLogger.log("info", `Unregistered extension plugin: ${i} (extension: ${t})`), a;
        }
        async _loadExtensionPluginContent(e, t) {
          const r = (0, s.basename)(e),
            n = {
              name: r,
              localPath: e,
              extensionId: t
            },
            o = await (0, or.Y__)(e, r, {
              name: r,
              version: "0.0.0"
            });
          return o.displayName && (n.name = o.displayName), {
            identifier: {
              source: "extension",
              sourceInfo: n
            },
            installPath: e,
            ...(void 0 !== o.displayName && {
              displayName: o.displayName
            }),
            ...(void 0 !== o.description && {
              description: o.description
            }),
            ...(void 0 !== o.authorName && {
              authorName: o.authorName
            }),
            ...(void 0 !== o.logoUrl && {
              logoUrl: o.logoUrl
            }),
            ...(void 0 !== o.version && {
              version: o.version
            }),
            ...(void 0 !== o.homepage && {
              homepage: o.homepage
            }),
            ...(void 0 !== o.repository && {
              repository: o.repository
            }),
            skills: o.skills,
            rules: o.rules,
            agents: o.agents,
            commands: o.commands,
            mcpConfig: o.mcpConfig ?? void 0,
            capabilities: o.capabilities,
            hooks: o.hooks
          };
        }
        _rememberExtensionPluginOriginalPath(e) {
          let t = this._extensionPluginOriginalPaths.get(e.extensionId);
          t || (t = new Map(), this._extensionPluginOriginalPaths.set(e.extensionId, t)), t.set(e.originalPath, e.canonicalPath);
        }
        _forgetExtensionPluginOriginalPath(e, t) {
          const r = this._extensionPluginOriginalPaths.get(e);
          if (r) {
            for (const [e, n] of r) n === t && r.delete(e);
            0 === r.size && this._extensionPluginOriginalPaths.delete(e);
          }
        }
        _getExtensionPluginPaths() {
          const e = [];
          for (const [t, r] of this._extensionPlugins) for (const n of r.keys()) e.push({
            canonicalPath: n,
            extensionId: t
          });
          return e;
        }
        async _reloadExtensionPlugins() {
          const e = this._getExtensionPluginPaths(),
            t = [];
          for (const {
            canonicalPath: r,
            extensionId: n
          } of e) try {
            const e = await this._loadExtensionPluginContent(r, n),
              s = this._extensionPlugins.get(n);
            s && s.set(r, e), t.push(e);
          } catch (e) {
            this.pluginLogger.log("error", `Failed to reload extension plugin ${r}: ${e}`);
            const s = this._extensionPlugins.get(n),
              o = s?.get(r);
            o && t.push(o);
          }
          return t;
        }
        async ensureLoaded() {
          this.loadPromise ? await this.loadPromise : this.loadedOnce || (await this.reload());
        }
        async load() {
          const e = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const t = (0, ge.q6)().withName("LocalPluginsService.load"),
              r = (jd(e, (0, I.VI)(t), !1), performance.now()),
              n = e => {
                this.pluginLogger.increment(`local_plugins_service.load.${e}`, 1), this.pluginLogger.distribution("local_plugins_service.load.duration", performance.now() - r, {
                  outcome: e
                });
              },
              s = this.getSettings(),
              o = zd(this.marketplaceOptions, this.userHomeDirectory),
              i = s.importThirdPartyPlugins,
              a = s.loadUserLocalPlugins ?? !0,
              c = s.loadCursorFirstParty ?? o.length > 0;
            if (!i && !c && !a) return this.pluginLogger.log("info", "Skipping plugin loading, cursor 1p, 3p, and user-local plugins are disabled"), {
              plugins: [],
              failures: [],
              sourceUnavailable: !1
            };
            this.pluginLogger.increment("local_plugins_service.load.start", 1);
            const l = (e, t) => {
              this.pluginLogger.increment("local_plugins_service.load_plugin.error", 1), this.pluginLogger.log("error", `Cursor plugin load error ${e.name}@${e.version}: ${t?.message ?? String(t)}`);
            };
            try {
              const e = await (0, or.wpN)(this.workspacePaths, {
                userHomeDir: this.userHomeDirectory,
                loadClaude: i,
                loadUserLocal: a,
                loadCursorFirstParty: c && o.length > 0,
                marketplaceSources: o.length > 0 ? o.map(e => ({
                  ...e,
                  onCursorError: l
                })) : void 0,
                onError: (e, t) => {
                  this.pluginLogger.log("error", `Claude plugin load error ${e.raw}: ${t?.message ?? String(t)}`);
                },
                log: this.pluginLogger,
                localPluginVariablesLookup: this.localPluginVariablesLookup
              });
              return n("success"), this.pluginLogger.log("info", `Plugins loaded in ${(performance.now() - r).toFixed(1)}ms`), e;
            } catch (e) {
              return n("error"), this.pluginLogger.log("error", `Failed to load all plugins: ${e}`), {
                plugins: [],
                failures: [],
                sourceUnavailable: !0
              };
            }
          } catch (t) {
            e.error = t, e.hasError = !0;
          } finally {
            Gd(e);
          }
        }
      }
      var Hd = r(38445);
      const Kd = 3e5,
        Vd = BigInt(0),
        Yd = BigInt(8),
        Qd = BigInt(16),
        Xd = BigInt(65535);
      function Zd(e) {
        const t = e.trim();
        if (0 === t.length) return;
        const r = t.includes("://") ? t : `https://${t}`;
        try {
          return new URL(r);
        } catch {
          return;
        }
      }
      function ep(e) {
        let t = e.trim().replace(/\.+$/, "").toLowerCase();
        if (t.startsWith("[")) {
          const e = t.indexOf("]");
          -1 !== e && (t = t.slice(1, e));
        } else if (t.split(":").length - 1 == 1) {
          const e = t.lastIndexOf(":");
          [...t.slice(e + 1)].every(e => /\d/.test(e)) && (t = t.slice(0, e));
        }
        return t;
      }
      function tp(e) {
        const t = e.split(".");
        if (4 !== t.length) return;
        let r = Vd;
        for (const e of t) {
          if (!/^\d{1,3}$/.test(e)) return;
          const t = Number(e);
          if (!Number.isInteger(t) || t < 0 || t > 255) return;
          r = r << Yd | BigInt(t);
        }
        return {
          version: 4,
          value: r
        };
      }
      function rp(e) {
        if (0 === e.length) return [];
        const t = [],
          r = e.split(":");
        for (let e = 0; e < r.length; e++) {
          const n = r[e];
          if (0 === n.length) return;
          if (n.includes(".")) {
            if (e !== r.length - 1) return;
            const s = tp(n);
            if (!s) return;
            t.push(Number(s.value >> Qd & Xd)), t.push(Number(s.value & Xd));
          } else {
            if (!/^[0-9a-f]{1,4}$/i.test(n)) return;
            t.push(Number.parseInt(n, 16));
          }
        }
        return t;
      }
      function np(e) {
        return tp(e) ?? function (e) {
          const t = ep(e);
          if (0 === t.length || t.includes(":::")) return;
          const r = t.indexOf("::");
          if (-1 === r) {
            const e = rp(t);
            if (!e || 8 !== e.length) return;
            return {
              version: 6,
              value: e.reduce((e, t) => e << Qd | BigInt(t), Vd)
            };
          }
          if (-1 !== t.indexOf("::", r + 1)) return;
          const n = rp(t.slice(0, r)),
            s = rp(t.slice(r + 2));
          if (!n || !s) return;
          const o = n.length + s.length;
          if (o > 7) return;
          return {
            version: 6,
            value: [...n, ...new Array(8 - o).fill(0), ...s].reduce((e, t) => e << Qd | BigInt(t), Vd)
          };
        }(e);
      }
      function sp(e, t) {
        const r = ep(e),
          n = ep(t);
        if ("*" === n) return !0;
        if (n.includes("/")) return function (e, t) {
          const r = t.lastIndexOf("/");
          if (r <= 0 || r === t.length - 1) return !1;
          const n = np(t.slice(0, r)),
            s = np(e);
          if (!n || !s || n.version !== s.version) return !1;
          const o = Number(t.slice(r + 1)),
            i = 4 === n.version ? 32 : 128;
          if (!Number.isInteger(o) || o < 0 || o > i) return !1;
          const a = BigInt(i - o);
          return s.value >> a == n.value >> a;
        }(r, n);
        if (n.startsWith("*.")) {
          const e = n.slice(2);
          return r === e || r.endsWith(`.${e}`);
        }
        return r === n;
      }
      function op(e, t) {
        if (!e.includes("*")) return e === t;
        const r = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
        return new RegExp(`^${r}$`).test(t);
      }