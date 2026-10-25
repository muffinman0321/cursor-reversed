class hn {
        constructor(e, t) {
          this.cursorRulesServices = e, this.getAgentStoreSkillsContext = t, this.onChangeCallbacks = new Set();
        }
        async getAllCursorRules(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = Ur(t, (0, E.VI)(e.withName("MergedCursorRulesService.getAllCursorRules")), !1),
              n = this.cursorRulesServices.map(e => e.getAllCursorRules(r.ctx).catch(e => ((0, sr.debuglog)("Failed to load cursor rules from service:", e), []))),
              s = await Promise.all(n);
            return Nr(s.flat(), this.getAgentStoreSkillsContext());
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            Fr(t);
          }
        }
        reload(e) {
          for (const t of this.cursorRulesServices) t.reload(e);
        }
        scheduleDidChangeRules() {
          void 0 === this.changeTimer && (this.changeTimer = setTimeout(() => {
            this.changeTimer = void 0;
            for (const e of Array.from(this.onChangeCallbacks)) e();
          }, hn.CHANGE_COALESCE_MS));
        }
        ensureChangeListenersRegistered() {
          void 0 === this.disposeChangeListeners && (this.disposeChangeListeners = this.cursorRulesServices.map(e => e.onDidChangeRules(() => this.scheduleDidChangeRules())));
        }
        disposeChangeListenersIfUnused() {
          if (!(this.onChangeCallbacks.size > 0 || void 0 === this.disposeChangeListeners)) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0, void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0);
          }
        }
        onDidChangeRules(e) {
          return this.onChangeCallbacks.add(e), this.ensureChangeListenersRegistered(), () => {
            this.onChangeCallbacks.delete(e), this.disposeChangeListenersIfUnused();
          };
        }
        dispose() {
          if (void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0), this.onChangeCallbacks.clear(), void 0 !== this.disposeChangeListeners) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0;
          }
          for (const e of this.cursorRulesServices) e.dispose && e.dispose();
        }
      }
      hn.CHANGE_COALESCE_MS = 1e3;
      class fn {
        constructor(e, t, r, n, o, i, a, c) {
          this.gitExecutor = t, this.rootDirectory = r, this.loadNestedRules = n, this.getThirdPartyExtensibilityEnabled = o, this.loadTraceId = void 0, this.onChangeCallbacks = new Set(), this.nestedExtensibilityService = new Jr(r, t, (0, fe.homedir)(), o), this.ignoreService = a ?? new Ze(t, void 0, [this.rootDirectory]);
          const l = performance.now();
          if (this._rules = this.load(e, c).then(t => {
            try {
              $r.info(e, "LocalCursorRulesService load completed", {
                durationMs: Math.round(performance.now() - l),
                ruleCount: t.length
              });
            } catch {}
            return t;
          }).catch(e => ((0, sr.debuglog)("Failed to load cursor rules:", e), [])), i) {
            const e = [".cursor/rules/**/*.mdc", "AGENTS.md", "CLAUDE.md", "CLAUDE.local.md", ".cursorrules", ".cursorignore"];
            this.unsubscribeWatcher = i.subscribe(this.rootDirectory, e, e => {
              const t = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const r = (0, ge.q6)(),
                  n = Ur(t, (0, E.VI)(r.withName("LocalCursorRulesService.fileWatcher.subscribe")), !1);
                if (".cursorignore" === (0, s.basename)(e)) return fn.getRipwalkCache().clear(), void this.reload(n.ctx);
                this.reloadAtPath(n.ctx, e);
              } catch (e) {
                t.error = e, t.hasError = !0;
              } finally {
                Fr(t);
              }
            });
          }
        }
        reload(e) {
          this._rules = this.load(e).catch(e => ((0, sr.debuglog)("Failed to load cursor rules:", e), []));
          for (const e of this.onChangeCallbacks) e();
        }
        static getRipwalkCache() {
          return fn.ripwalkCache ??= new Ue(), fn.ripwalkCache;
        }
        reloadAtPath(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.reloadAtPath")), !1),
              s = this._rules;
            this._rules = (async () => {
              const e = (await s).filter(e => e.fullPath !== t);
              if (jr && t.endsWith(".mdc") && (await this.isCursorIgnored(t))) return e;
              const r = (await this.readRulesAtPath(n.ctx, t)).map(e => this.toCursorRule(e));
              return [...e, ...r];
            })().catch(e => ((0, sr.debuglog)("Failed to load cursor rules at path:", e), []));
            for (const e of this.onChangeCallbacks) e();
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        isRuleMarkdownFile(e) {
          return "CLAUDE.md" === e || "CLAUDE.local.md" === e || "AGENTS.md" === e;
        }
        async readRulesAtPath(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.readRulesAtPath")), !1),
              o = (0, s.basename)(t);
            if (".cursorrules" === o) {
              const e = (0, s.resolve)(this.rootDirectory),
                t = (await $e(n.ctx, this.gitExecutor, e)) || e,
                r = await this.loadCursorRulesRule(n.ctx, t);
              return r ? [r] : [];
            }
            if (o.endsWith(".mdc")) try {
              const e = mn(await (0, ke.yR)(t));
              if (e) return [{
                filename: (0, s.basename)(t, ".mdc"),
                path: t,
                frontmatter: e.frontmatter,
                rawFrontmatter: e.rawFrontmatter,
                body: e.body
              }];
            } catch {} else if (this.isRuleMarkdownFile(o)) try {
              return await this.loadRulesFromMarkdownFile(n.ctx, (0, s.dirname)(t), o);
            } catch {}
            return [];
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        onDidChangeRules(e) {
          return this.onChangeCallbacks.add(e), () => {
            this.onChangeCallbacks.delete(e);
          };
        }
        dispose() {
          this.unsubscribeWatcher && (this.unsubscribeWatcher(), this.unsubscribeWatcher = void 0);
        }
        async load(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.load")), !1);
            this.loadTraceId = n.span.spanContext().traceId;
            const o = (0, s.resolve)(this.rootDirectory),
              i = (await $e(n.ctx, this.gitExecutor, o)) || o,
              a = this.loadCursorRulesRule(n.ctx, i).then(e => e ? [e] : []),
              c = this.loadRulesFromDirAndAncestors(n.ctx, o);
            let l, u;
            if (this.loadNestedRules) {
              const e = t ?? this.nestedExtensibilityService.discover(n.ctx);
              l = e.then(e => this.parseNestedRuleFiles(n.ctx, e.rules)), u = e.then(e => this.parseNestedMarkdownFiles(n.ctx, e.markdown));
            } else l = [], u = [];
            const d = (await Promise.all([a, c, l, u])).flat(),
              p = new Map();
            for (const e of d) p.set(e.path, e);
            return [...p.values()].map(e => this.toCursorRule(e));
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        async loadCursorRulesRule(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.loadCursorrules")), !1);
            try {
              const e = (0, s.join)(t, ".cursorrules");
              if ((await (0, n.stat)(e)).isFile()) {
                return {
                  filename: ".cursorrules",
                  path: e,
                  frontmatter: {
                    alwaysApply: !0
                  },
                  body: await (0, ke.yR)(e)
                };
              }
            } catch {}
            return null;
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        async getAllCursorRules(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            return Ur(t, (0, E.VI)(e.withName("LocalCursorRulesService.getAllCursorRules")), !1).span.setAttribute("cacheTraceId", this.loadTraceId ?? "undefined"), await this._rules;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            Fr(t);
          }
        }
        toCursorRule(e) {
          return function (e) {
            let t;
            if (!0 === e.frontmatter.alwaysApply) t = {
              case: "global",
              value: new ar.i9()
            };else {
              const r = (0, or.nSO)(e.frontmatter.globs);
              t = r && r.length > 0 ? {
                case: "fileGlobbed",
                value: new ar.uT({
                  globs: r
                })
              } : "string" == typeof e.frontmatter.description && e.frontmatter.description.trim().length > 0 ? {
                case: "agentFetched",
                value: new ar.Xo({
                  description: Xr(e.frontmatter.description)
                })
              } : {
                case: "manuallyAttached",
                value: new ar._u()
              };
            }
            const r = e.frontmatter["metadata.environments"],
              n = Array.isArray(r) ? r : [],
              s = e.frontmatter["metadata.disabledEnvironments"],
              o = Array.isArray(s) ? s : [],
              i = e.frontmatter["metadata.scopedTo"],
              a = Array.isArray(i) ? i : [];
            return new ar.DX({
              fullPath: e.path,
              content: e.body,
              type: new ar.f5({
                type: t
              }),
              environments: n,
              disabledEnvironments: o,
              scopedTo: a,
              frontmatter: e.rawFrontmatter ?? ""
            });
          }({
            path: e.path,
            body: e.body,
            frontmatter: e.frontmatter,
            rawFrontmatter: e.rawFrontmatter
          });
        }
        async loadRulesFromDirAndAncestors(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.loadRulesFromDirAndAncestors")), !1),
              o = [];
            let i = t;
            const a = this.getThirdPartyExtensibilityEnabled();
            for (;;) {
              const e = (0, s.join)(i, ".cursor", "rules"),
                t = i;
              o.push((async () => (await this.dirIsDirectory(n.ctx, e)) ? this.loadRulesFromDirectory(n.ctx, t) : [])());
              const r = [];
              a && r.push("CLAUDE.md", "CLAUDE.local.md"), r.push("AGENTS.md");
              for (const e of r) o.push(this.loadRulesFromMarkdownFile(n.ctx, i, e));
              const c = (0, s.dirname)(i);
              if (c === i) break;
              i = c;
            }
            const c = (await Promise.all(o)).flat();
            return n.span.setAttribute("rules", c.length), c;
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        async loadRulesFromMarkdownFile(e, t, r) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Ur(o, (0, E.VI)(e.withName("LocalCursorRulesService.loadRulesFromMarkdownFile")), !1).span.setAttribute("filename", r);
            try {
              const e = (0, s.join)(t, r);
              if (await this.isCursorIgnored(e)) return [];
              if ((await (0, n.stat)(e)).isFile()) {
                const t = await (0, ke.yR)(e),
                  n = Buffer.byteLength(t, "utf8") > Lr ? function ({
                    content: e,
                    filename: t
                  }) {
                    const r = Buffer.from(e, "utf8");
                    let n = Lr;
                    for (; 128 == (192 & r.readUInt8(n));) n--;
                    const s = `[truncated: ${t} is ${Math.round(r.length / 1024)} KB; only the first 100 KB is included]`;
                    return `${r.subarray(0, n).toString("utf8")}\n\n${s}`;
                  }({
                    content: t,
                    filename: r
                  }) : t;
                return [{
                  filename: (0, s.basename)(e, ".md"),
                  path: e,
                  frontmatter: {
                    alwaysApply: !0
                  },
                  body: n
                }];
              }
            } catch {}
            return [];
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            Fr(o);
          }
        }
        async isCursorIgnored(e) {
          try {
            const t = await Ve((0, s.resolve)(this.rootDirectory, e));
            return null === t || (await this.ignoreService.isCursorIgnored(t));
          } catch {
            return !1;
          }
        }
        async parseNestedRuleFiles(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.parseNestedRuleFiles")), !1),
              o = await Promise.all(t.map(async e => {
                try {
                  const t = mn(await (0, ke.yR)(e));
                  if (t) return {
                    filename: (0, s.basename)(e, ".mdc"),
                    path: e,
                    frontmatter: t.frontmatter,
                    rawFrontmatter: t.rawFrontmatter,
                    body: t.body
                  };
                } catch {}
              })),
              i = o.filter(e => void 0 !== e);
            return n.span.setAttribute("ruleFiles", i.length), i;
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        async parseNestedMarkdownFiles(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.parseNestedMarkdownFiles")), !1),
              o = await Promise.all(t.map(async e => {
                try {
                  const t = (0, s.basename)(e);
                  if (!this.isRuleMarkdownFile(t)) return [];
                  const r = (0, s.dirname)(e);
                  return await this.loadRulesFromMarkdownFile(n.ctx, r, t);
                } catch {}
                return [];
              })),
              i = o.flat();
            return n.span.setAttribute("markdownFiles", i.length), i;
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        async loadRulesFromDirectory(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.loadRulesFromDirectory")), !1),
              i = [];
            try {
              const e = (0, s.join)(t, ".cursorignore"),
                r = jr ? await (0, n.stat)(e).then(t => t.isFile() ? [e] : [], () => []) : [],
                a = jr ? {
                  root: t,
                  searchPaths: [(0, s.join)(".cursor", "rules")],
                  includeGlobs: ["**/*.mdc"],
                  cursorIgnoreFiles: r,
                  followSymlinks: !0,
                  source: "cursor_rules"
                } : {
                  root: (0, s.join)(t, ".cursor", "rules"),
                  includeGlobs: ["**/*.mdc"],
                  followSymlinks: !0,
                  source: "cursor_rules"
                },
                c = fn.getRipwalkCache().walk(o.ctx, a);
              for await (const e of c.lines) {
                const t = (0, s.join)(a.root, e);
                i.push(...(await this.readRulesAtPath(o.ctx, t)));
              }
            } catch {}
            return o.span.setAttribute("rules", i.length), i;
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        async dirIsDirectory(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Ur(r, (0, E.VI)(e.withName("LocalCursorRulesService.dirIsDirectory")), !1);
            try {
              return (await (0, n.stat)(t)).isDirectory();
            } catch {
              return !1;
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
      }
      class gn {
        constructor(e, t, r, n, s, o, i = () => !0, a = Promise.resolve(), c = "ide", l, u = () => [], d) {
          if (this.workspacePaths = t, this.userHomeDirectory = r, this.gitExecutor = n, this.initialBuiltinSkillsSyncPromise = a, this.agentStoreLoadInFlight = !1, this.agentStoreLoadRequestedWhileInFlight = !1, this.agentStoreLoadGeneration = 0, this.watchersByFolder = new Map(), this.onChangeCallbacks = new Set(), this.reloadRequestedDuringSeed = !1, this.surface = c, this.getAgentStoreSkillRoots = u, this.fileWatcher = o, this.getThirdPartyExtensibilityEnabled = i, this.catalogCache = d, this.workspaceCatalogKey = ur({
            kind: "workspace",
            surface: c,
            loadNestedSkills: s,
            thirdPartyExtensibility: i(),
            workspacePaths: [...t].sort(),
            userHomeDirectory: r
          }), void 0 !== l && l.length !== t.length) throw new Error(`initialNestedExtensibilityResults length (${l.length}) must match workspacePaths length (${t.length})`);
          this.nestedExtensibilityEntries = s ? t.map(e => new Jr(e, n, r, i)) : [], this.foldersToWatch = this.computeFoldersToWatch();
          const p = performance.now();
          let m = !1,
            h = !1,
            f = !1;
          const g = this.loadAll(e, l).then(t => {
            try {
              $r.info(e, "AgentSkillsCursorRulesService load completed", {
                durationMs: Math.round(performance.now() - p),
                ruleCount: t.rules.length,
                skillCount: t.agentSkills.length,
                servedFromCache: m
              });
            } catch {}
            return t;
          }).catch(e => (h = !0, ln("Failed to load Agent Skills")(e)));
          if (void 0 === this.catalogCache) this._loaded = g;else {
            const t = this.readCatalog(this.workspaceCatalogKey).then(r => (f = !0, this._loaded !== t ? this._loaded : (h && this.closeSeedWindow(e), void 0 === r ? g : (m = !0, r))));
            this.seededLoaded = t, this._loaded = t, g.then(r => {
              this._loaded === t ? h ? f && this.closeSeedWindow(e) : (this._loaded = g, m && this.notifyChanged(), this.persistCatalog(this.workspaceCatalogKey, r), this.closeSeedWindow(e)) : this.seededLoaded = void 0;
            });
          }
          this.refreshAgentStoreSkills(), this.setupWatchers(this.foldersToWatch);
        }
        closeSeedWindow(e) {
          this.seededLoaded = void 0, this.reloadRequestedDuringSeed && (this.reloadRequestedDuringSeed = !1, this.reload(e));
        }
        async readCatalog(e) {
          if (void 0 !== this.catalogCache) try {
            const t = await this.catalogCache.read(e);
            return void 0 === t ? void 0 : await async function (e) {
              if (!pr(e)) return;
              const t = new Map();
              if (await Promise.all(e.realSkillFilePathsByFullPath.map(async ([r, n]) => {
                const s = e.fileMtimesMs[n];
                void 0 !== s && (await dr(r)) === s && t.set(r, n);
              })), 0 === t.size) return;
              const r = e => void 0 !== e && t.has(e);
              try {
                return {
                  rules: e.rules.map(e => ar.DX.fromJson(e, {
                    ignoreUnknownFields: !0
                  })).filter(e => r(e.fullPath)),
                  agentSkills: e.agentSkills.map(e => ir.N.fromJson(e, {
                    ignoreUnknownFields: !0
                  })).filter(e => r(e.fullPath)),
                  realSkillFilePathsByFullPath: t
                };
              } catch (e) {
                return void lr("snapshot failed to decode: %O", e);
              }
            }(t);
          } catch (e) {
            return void an("Failed to read the skills catalog cache: %O", e);
          }
        }
        persistCatalog(e, t) {
          const r = this.catalogCache;
          void 0 !== r && async function (e) {
            const t = new Set(e.realSkillFilePathsByFullPath.values()),
              r = {};
            return await Promise.all(Array.from(t, async e => {
              const t = await dr(e);
              void 0 !== t && (r[e] = t);
            })), {
              version: 1,
              rules: e.rules.map(e => e.toJson()),
              agentSkills: e.agentSkills.map(e => e.toJson()),
              realSkillFilePathsByFullPath: Array.from(e.realSkillFilePathsByFullPath),
              fileMtimesMs: r
            };
          }(t).then(t => r.write(e, t)).catch(e => {
            an("Failed to persist the skills catalog cache: %O", e);
          });
        }
        computeFoldersToWatch() {
          const e = this.getThirdPartyExtensibilityEnabled(),
            t = new Set();
          for (const r of this.workspacePaths) {
            t.add((0, s.join)(r, ".cursor", "rules"));
            for (const n of br(r, e)) t.add(n.dirPath);
          }
          for (const r of Sr(this.userHomeDirectory, e)) t.add(r.dirPath);
          for (const e of this.getAgentStoreSkillRoots()) t.add(e);
          return t.add(vr(this.userHomeDirectory).dirPath), Array.from(t);
        }
        setupWatchers(e) {
          if (!this.fileWatcher) return;
          const t = ["**"];
          for (const r of e) {
            if (this.watchersByFolder.has(r)) continue;
            const e = this.fileWatcher.subscribe(r, t, e => {
              const t = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const r = (0, ge.q6)(),
                  n = Ur(t, (0, E.VI)(r.withName("AgentSkillsCursorRulesService.fileWatcher.subscribe")), !1);
                this.reloadAtPath(n.ctx, e);
              } catch (e) {
                t.error = e, t.hasError = !0;
              } finally {
                Fr(t);
              }
            });
            this.watchersByFolder.set(r, e);
          }
        }
        removeWatchers(e) {
          for (const t of e) {
            const e = this.watchersByFolder.get(t);
            e && (e(), this.watchersByFolder.delete(t));
          }
        }
        async getAllCursorRules(e) {
          const [t] = await Promise.all([this._loaded, this.awaitAgentStoreSeed()]);
          return this.withAgentStoreSkills(t).rules;
        }
        async awaitAgentStoreSeed() {
          void 0 !== this.agentStoreSeedInFlight && (await (0, Se.wj)(this.agentStoreSeedInFlight, 250, "Agent Store skills cache read timed out").catch(() => {}));
        }
        reload(e) {
          this.syncWatchers(), this.seededLoaded = void 0, this.reloadRequestedDuringSeed = !1;
          const t = this.loadAll(e),
            r = t.catch(ln("Failed to load Agent Skills"));
          this._loaded = r, t.then(e => {
            this._loaded === r && this.persistCatalog(this.workspaceCatalogKey, e);
          }, () => {}), this.refreshAgentStoreSkills(), this.notifyChanged();
        }
        reloadSkillRoots() {
          try {
            this.syncWatchers();
          } finally {
            this.refreshAgentStoreSkills();
          }
        }
        syncWatchers() {
          const e = this.computeFoldersToWatch(),
            t = new Set(this.foldersToWatch),
            r = new Set(e);
          this.removeWatchers(this.foldersToWatch.filter(e => !r.has(e))), this.setupWatchers(e.filter(e => !t.has(e))), this.foldersToWatch = e;
        }
        isPrunedByExtensibilityScan(e) {
          const t = e.replace(/\\/g, "/");
          for (const e of this.foldersToWatch) {
            const r = e.replace(/\\/g, "/");
            if (t.startsWith(`${r}/`)) return t.slice(r.length + 1).split("/").slice(0, -1).some(e => e.startsWith("."));
          }
          return !1;
        }
        reloadAtPath(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = Ur(r, (0, E.VI)(e.withName("AgentSkillsCursorRulesService.reloadAtPath")), !1),
              i = t.endsWith("SKILL.md") ? t : (0, s.join)(t, "SKILL.md");
            if (void 0 !== this.seededLoaded && this._loaded === this.seededLoaded && !this.getAgentStoreSkillRoots().some(e => dn(i, e))) return void (this.reloadRequestedDuringSeed = !0);
            if (this.getAgentStoreSkillRoots().some(e => dn(i, e))) return void this.refreshAgentStoreSkills();
            if (this.foldersToWatch.some(e => "" === (0, s.relative)(e, t))) return void this.reload(o.ctx);
            const a = this._loaded,
              c = (async () => {
                const e = await a,
                  {
                    realSkillFilePathsByFullPath: t
                  } = e,
                  r = function (e, t) {
                    const r = new Map(e.realSkillFilePathsByFullPath);
                    for (const e of t) r.delete(e);
                    return {
                      rules: e.rules.filter(e => !t.has(e.fullPath)),
                      agentSkills: e.agentSkills.filter(e => !t.has(e.fullPath)),
                      realSkillFilePathsByFullPath: r
                    };
                  }(e, new Set([i]));
                if (wr(i) || this.isPrunedByExtensibilityScan(i)) return r;
                const s = t.get(i);
                if (void 0 === s) {
                  try {
                    await (0, n.stat)(i);
                  } catch {
                    return r;
                  }
                  return await this.loadAll(o.ctx);
                }
                let c;
                try {
                  c = await (0, n.realpath)(i);
                } catch {
                  return await this.loadAll(o.ctx);
                }
                if (c !== s) return await this.loadAll(o.ctx);
                try {
                  return on(r, {
                    ...(await async function (e) {
                      const t = await (0, ke.yR)(e);
                      return {
                        skillFilePath: e,
                        content: t,
                        parsed: (0, cr.be)(t)
                      };
                    }(i)),
                    realSkillFilePath: c
                  }, this.surface), r;
                } catch {
                  return await this.loadAll(o.ctx);
                }
              })().catch(ln("Failed to load Agent Skills at path"));
            this._loaded = c, this.notifyChanged();
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
        async getAllAgentSkills(e) {
          const [t] = await Promise.all([this._loaded, this.awaitAgentStoreSeed()]);
          return this.withAgentStoreSkills(t).agentSkills;
        }
        withAgentStoreSkills(e) {
          const t = this.settledAgentStoreSkills?.loaded;
          if (void 0 === t || 0 === t.realSkillFilePathsByFullPath.size) return e;
          const r = new Set(e.realSkillFilePathsByFullPath.values()),
            n = {
              rules: [...e.rules],
              agentSkills: [...e.agentSkills],
              realSkillFilePathsByFullPath: new Map(e.realSkillFilePathsByFullPath)
            },
            s = new Set();
          for (const [e, o] of t.realSkillFilePathsByFullPath) n.realSkillFilePathsByFullPath.has(e) || r.has(o) ? s.add(e) : n.realSkillFilePathsByFullPath.set(e, o);
          for (const e of t.rules) s.has(e.fullPath) || n.rules.push(e);
          for (const e of t.agentSkills) s.has(e.fullPath) || n.agentSkills.push(e);
          return n;
        }
        refreshAgentStoreSkills() {
          const e = this.getAgentStoreSkillRoots().filter(e => "" !== e.trim()),
            t = ++this.agentStoreLoadGeneration;
          var r, n;
          if (void 0 === this.settledAgentStoreSkills || (r = this.settledAgentStoreSkills.roots, n = e, r.length === n.length && r.every((e, t) => e === n[t])) || (this.settledAgentStoreSkills = void 0, this.notifyChanged()), 0 !== e.length) {
            if (void 0 === this.settledAgentStoreSkills) {
              const r = this.seedAgentStoreSkills(e, t).finally(() => {
                this.agentStoreSeedInFlight === r && (this.agentStoreSeedInFlight = void 0);
              });
              this.agentStoreSeedInFlight = r;
            }
            this.agentStoreLoadInFlight ? this.agentStoreLoadRequestedWhileInFlight = !0 : (this.agentStoreLoadInFlight = !0, (0, Se.wj)(this.loadAgentStoreSkills(e), 3e4, "Agent Store skills walk timed out").then(r => {
              t === this.agentStoreLoadGeneration && (this.settledAgentStoreSkills = {
                roots: e,
                loaded: r
              }, this.notifyChanged(), (r.rules.length > 0 || r.agentSkills.length > 0) && this.persistCatalog(un(this.surface, e), r));
            }, e => {
              an("Failed to load Agent Store skills: %O", e);
            }).finally(() => {
              this.agentStoreLoadInFlight = !1, this.agentStoreLoadRequestedWhileInFlight && (this.agentStoreLoadRequestedWhileInFlight = !1, this.refreshAgentStoreSkills());
            }));
          }
        }
        async seedAgentStoreSkills(e, t) {
          const r = await this.readCatalog(un(this.surface, e));
          void 0 !== r && t === this.agentStoreLoadGeneration && void 0 === this.settledAgentStoreSkills && (this.settledAgentStoreSkills = {
            roots: e,
            loaded: r
          }, this.notifyChanged());
        }
        async loadAgentStoreSkills(e) {
          const t = cn(),
            r = (await Promise.all(e.map(e => zr(e)))).flat().filter(e => !wr(e)),
            n = await Promise.all(r.map(e => Wr(e))),
            s = new Set();
          for (const e of n) s.has(e.realSkillFilePath) || (s.add(e.realSkillFilePath), on(t, e, this.surface));
          return t;
        }
        notifyChanged() {
          for (const e of Array.from(this.onChangeCallbacks)) e();
        }
        onDidChangeSkills(e) {
          return this.onDidChangeRules(e);
        }
        onDidChangeRules(e) {
          return this.onChangeCallbacks.add(e), () => {
            this.onChangeCallbacks.delete(e);
          };
        }
        dispose() {
          for (const e of this.watchersByFolder.values()) e();
          this.watchersByFolder.clear();
        }
        async loadAll(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Ur(r, (0, E.VI)(e.withName("AgentSkillsCursorRulesService.loadAll")), !1);
            await this.initialBuiltinSkillsSyncPromise;
            const s = [],
              o = [],
              i = new Map(),
              a = Promise.all(this.nestedExtensibilityEntries.map((e, r) => (t?.[r] ?? e.discover(n.ctx)).catch(e => {
                an("Failed to discover nested agent skills: %O", e);
              }))),
              c = new Set(this.getAgentStoreSkillRoots()),
              l = await Promise.all(this.foldersToWatch.filter(e => !c.has(e)).map(async e => {
                const t = (await zr(e)).filter(e => !wr(e));
                return Promise.all(t.map(e => Wr(e)));
              })),
              u = new Set();
            for (const e of l) for (const t of e) if (!u.has(t.realSkillFilePath)) if (u.add(t.realSkillFilePath), "error" in t) i.set(t.skillFilePath, t.realSkillFilePath), sn({
              rules: s,
              agentSkills: o,
              skillFilePath: t.skillFilePath,
              errorMessage: t.error
            });else {
              if (Qr(t.parsed, this.surface)) continue;
              i.set(t.skillFilePath, t.realSkillFilePath), s.push(rn(t)), en(t.parsed) || o.push(nn(t));
            }
            const d = (await a).flatMap(e => e?.skills ?? []).filter(e => !wr(e)),
              p = await Promise.all(d.map(e => M(e))),
              m = [];
            for (const [e, t] of d.entries()) {
              const r = p[e];
              u.has(r) || (u.add(r), m.push(t));
            }
            const h = await Promise.all(m.map(e => Wr(e)));
            for (const e of h) if ("error" in e) i.set(e.skillFilePath, e.realSkillFilePath), sn({
              rules: s,
              agentSkills: o,
              skillFilePath: e.skillFilePath,
              errorMessage: e.error
            });else {
              if (Qr(e.parsed, this.surface)) continue;
              i.set(e.skillFilePath, e.realSkillFilePath), s.push(rn(e)), en(e.parsed) || o.push(nn(e));
            }
            return n.span.setAttribute("agent_skills.total", s.length), n.span.setAttribute("agent_skills_proto.total", o.length), {
              rules: s,
              agentSkills: o,
              realSkillFilePathsByFullPath: i
            };
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Fr(r);
          }
        }
      }
      function yn(e) {
        let t;
        switch (e.type) {
          case "global":
            t = new ar.f5({
              type: {
                case: "global",
                value: new ar.i9()
              }
            });
            break;
          case "fileGlobbed":
            t = new ar.f5({
              type: {
                case: "fileGlobbed",
                value: new ar.uT({
                  globs: e.globs ?? []
                })
              }
            });
            break;
          case "agentFetched":
            t = new ar.f5({
              type: {
                case: "agentFetched",
                value: new ar.Xo({
                  description: Xr(e.description ?? "")
                })
              }
            });
            break;
          case "manuallyAttached":
            t = new ar.f5({
              type: {
                case: "manuallyAttached",
                value: new ar._u()
              }
            });
            break;
          default:
            e.type;
            t = new ar.f5({
              type: {
                case: "manuallyAttached",
                value: new ar._u()
              }
            });
        }
        return new ar.DX({
          fullPath: e.fullPath,
          content: e.content,
          type: t,
          gitRemoteOrigin: e.gitRemoteOrigin,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          environments: e.environments ?? [],
          disabledEnvironments: e.disabledEnvironments ?? [],
          scopedTo: []
        });
      }