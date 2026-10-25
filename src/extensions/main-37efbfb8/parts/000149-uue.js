class uue {
      constructor(e, a, n) {
        this.fileSystemWatcherService = a, this.extensionStartedAt = n, this._externalGitIndexes = new Map(), this._externalGitRootHits = new Map(), this._gitRootDiscoveryCache = new Map(), this._disposables = [], this._noWorkspaceRecheckScheduled = !1, this._crepectlRecheckScheduled = !1, this._constructRetryScheduled = !1, this._grepClientServiceStarted = !1, this._grepClientInitInFlight = !1, this._trackedStateSnapshotPushVersion = 0, this._onDidInvalidateTrackedState = new aa.EventEmitter(), this.onDidInvalidateTrackedState = this._onDidInvalidateTrackedState.event, this._onDidUpdateTrackedStateSnapshotEmitter = new aa.EventEmitter(), this.onDidUpdateTrackedStateSnapshot = (e, a, n) => {
          const t = this._onDidUpdateTrackedStateSnapshotEmitter.event(e, a, n);
          return void 0 !== this._latestTrackedStateSnapshot && e.call(a, this._latestTrackedStateSnapshot), t;
        }, this._onDidResetTrackedStateSnapshot = new aa.EventEmitter(), this.onDidResetTrackedStateSnapshot = this._onDidResetTrackedStateSnapshot.event, this._fallbackMonitor = new nue(), this._fallbackMonitor.init();
        const t = this._getCrepectlPath();
        if (this._crepectlPath = t.path, qn.info(`\tcrepectlPath: ${this._crepectlPath || "<NOT FOUND>"}`), !this._crepectlPath && !e.isDevelopment) return qn.error("crepectl binary not found in production build; disabling grep service"), this._fallbackMonitor.recordInit("no_crepectl", void 0, void 0, {
          reason: "activate",
          checkedPath: t.prodPath,
          appRoot: aa.env.appRoot,
          platform: process.platform,
          arch: process.arch,
          existsThrew: t.existsThrew
        }), this.updateTrackedStateSnapshot(null), void this.scheduleCrepectlRecheck();
        this.startGrepClientService("activate");
      }
      startGrepClientService(e) {
        this._grepClientServiceStarted || (this._grepClientServiceStarted = !0, this.initializeGrepClient(e), this._disposables.push(aa.workspace.onDidChangeWorkspaceFolders(() => {
          qn.info("Workspace folders changed, re-initializing GrepClient..."), this._fallbackMonitor.recordReinit(), this.disposeGrepClient(), this.resetTrackedStateSnapshot(), this.initializeGrepClient("workspaceFoldersChanged");
        })), this._disposables.push(aa.commands.registerCommand("cursor.grepClient.debug", () => this.showDebugMenu())));
      }
      onDidChange(e) {
        this._grepClient?.onDidChange(e);
      }
      onDidCreate(e) {
        this._grepClient?.onDidCreate(e);
      }
      onDidDelete(e) {
        this._grepClient?.onDidDelete(e);
      }
      async showDebugMenu() {
        const e = await aa.window.showQuickPick([{
          label: "Tracked State",
          description: "Debug git status, branch name, and repo layout"
        }, {
          label: "Warmup",
          description: "Trigger GrepClient warmup"
        }, {
          label: "Search",
          description: "Perform a grep search query"
        }], {
          placeHolder: "Select a GrepClient debug action"
        });
        if (!e) return;
        const a = aa.workspace.workspaceFolders?.map(e => e.uri.fsPath);
        switch (e.label) {
          case "Tracked State":
            await this.getTrackedState(a);
            break;
          case "Warmup":
            this.warmup(a);
            break;
          case "Search":
            {
              const e = await aa.window.showInputBox({
                prompt: "Enter search query",
                placeHolder: "e.g. function myFunction"
              });
              e && a && (await this.queryContent(a, e, {
                literal: !0,
                caseInsensitive: !1
              }));
              break;
            }
          default:
            {
              const a = e.label;
              throw new Error(`Unknown debug option: ${a}`);
            }
        }
      }
      warmup(e) {
        const a = this.getGrepClient();
        if (void 0 === a) return !1;
        try {
          return qn.debug("Warming up GrepClient for query..."), a.warmup(e), !0;
        } catch (e) {
          return qn.error("GrepClient warmup failed:", e), !1;
        }
      }
      _getCrepectlPath() {
        const e = aa.env.appRoot,
          a = "crepectl" + ("win32" === process.platform ? ".exe" : ""),
          n = Ile.join(e, "resources", "helpers", a),
          t = Ile.join(e, "..", "packages", "crepectl", "bin", a);
        let s = !1;
        for (const e of [n, t]) try {
          if (jce.existsSync(e)) return {
            path: e,
            prodPath: n,
            existsThrew: s
          };
        } catch {
          s = !0;
        }
        return {
          path: void 0,
          prodPath: n,
          existsThrew: s
        };
      }
      lastUnsupportedReason(e) {
        try {
          return e.takeLastUnsupportedReason?.() ?? void 0;
        } catch {
          return;
        }
      }
      async queryContent(e, a, n) {
        const t = this.getGrepClient();
        if (void 0 === t) return this._fallbackMonitor.record("uninit"), null;
        qn.trace(`queryContent: ${a}`), qn.trace(`roots: ${e}`), qn.trace(`options: ${JSON.stringify(n)}`);
        try {
          const s = performance.now(),
            o = await t.query(e, a, n);
          if (null === o) {
            const s = this.lastUnsupportedReason(t);
            if (qn.info(`Unsupported query '${a}' (${s ?? "unknown"})`), "no_index" === s || "no_overlap" === s) {
              const t = await this.tryExternalGitIndexQuery(e, a, n);
              if (null !== t) return this._fallbackMonitor.record("served"), t;
            }
            return this._fallbackMonitor.record("unsupported", s), null;
          }
          if (this._fallbackMonitor.record("served"), qn.info(`queryContent for '${a}' in ${performance.now() - s}ms`), qn.isTrace()) for (const [e, a] of Object.entries(o)) {
            qn.trace(`${e}: ${a.byFile.length} files, ${a.totalLines} lines, ${a.totalMatchedLines} matches, ${a.truncated ? "truncated" : ""}`);
            for (const e of a.byFile) qn.trace(`  ${e.file}: ${e.matches?.length ?? 0} matches`);
          }
          return o;
        } catch (e) {
          return qn.error("GrepClient queryContent failed:", e), this._fallbackMonitor.record("threw", e instanceof Error ? e.message : String(e)), null;
        }
      }
      async getTrackedState(e) {
        const a = this.getGrepClient();
        if (void 0 === a) return null;
        qn.trace(`getTrackedState: ${e ? e.join(", ") : "all"}`);
        try {
          const n = performance.now(),
            t = await a.getTrackedState(e);
          if (null === t) return qn.info("No tracked state available"), null;
          qn.info(`getTrackedState in ${performance.now() - n}ms`);
          for (const e of Object.values(t)) void 0 !== e.gitStatus && (e.gitStatus = due(e.gitStatus));
          for (const [e, a] of Object.entries(t)) qn.info(`\t${e}: git_status: ${void 0 !== a.gitStatus}, git_branch_name: ${void 0 !== a.gitBranchName}`);
          if (qn.isTrace()) for (const [e, a] of Object.entries(t)) if (qn.trace(`Root: ${e}`), qn.trace(`\tGit branch name: ${a.gitBranchName ?? "N/A"}`), a.gitStatus) for (const e of a.gitStatus.split("\n")) qn.trace(`\t\t${e}`);
          return t;
        } catch (e) {
          return qn.error("GrepClient getTrackedState failed:", e), null;
        }
      }
      async provideTextSearchResults(e, a, n, t) {
        const s = this.getGrepClient();
        if (void 0 === s) return qn.error("Cannot provide text search results because GrepClient is not available"), {
          failed: !0
        };
        const o = {
          literal: !0 !== e.isRegExp,
          caseInsensitive: !1 === e.isCaseSensitive,
          maxResults: a.maxResults,
          context: a.surroundingContext,
          wholeWord: e.isWordMatch
        };
        qn.trace(`query: ${JSON.stringify(e)}`);
        const r = await Promise.all(a.folderOptions.map(async t => {
          const r = t.folder.fsPath,
            i = t.excludes.filter(e => "string" == typeof e),
            m = {
              ...o,
              includes: t.includes,
              excludes: i
            };
          qn.trace(`folderOptions: ${JSON.stringify(t)}`);
          const d = new cue(n, a.previewOptions);
          return await s.queryWithCallback(r, e.pattern, m, (e, a) => {
            d.handleMessage(a);
          });
        }));
        for (const e of r) {
          if (null === e) return qn.error("Unsupported query has been skipped"), {
            failed: !0
          };
          if (e.limitHit) return {
            limitHit: !0
          };
        }
        return {};
      }
      disposeGrepClient() {
        this.invalidateTrackedStateSnapshotPushes(), this._watcherRegistration?.dispose(), this._watcherRegistration = void 0, this._disposeTrackedStateInvalidationSubscription?.(), this._disposeTrackedStateInvalidationSubscription = void 0, this._grepClient?.dispose(), this._grepClient = void 0, this.disposeExternalGitIndexes();
      }
      subscribeToTrackedStateInvalidated(e, a) {
        const n = e.onTrackedStateInvalidated((e, n) => {
          a();
        });
        return () => {
          e.offTrackedStateInvalidated(n);
        };
      }
      async initializeGrepClient(e) {
        const a = await aa.cursor.checkFeatureGate("instant_grep_indexing");
        a && aa.cursor.indexingGrepEnabled() ? await this.initializeGrepClient_(e) : (this._fallbackMonitor.recordInit(a ? "indexing_grep_disabled" : "gate_off"), this.updateTrackedStateSnapshot(null));
      }
      async resolveMaxInMemoryDocuments_() {
        try {
          const e = await aa.cursor.getDynamicConfigValue("instant_grep_indexing_config"),
            a = e?.max_in_memory_documents;
          if ("number" == typeof a && Number.isInteger(a) && a > 0) return a;
        } catch (e) {
          qn.error(`Failed to read max_in_memory_documents from instant_grep_indexing_config: ${e}`);
        }
      }
      async initializeGrepClient_(e) {
        qn.info("Initializing GrepClient"), this._grepClientInitInFlight = !0;
        try {
          const a = aa.workspace.workspaceFolders;
          if (!a || 0 === a.length) return qn.debug("No workspace folders available for GrepClient"), this._fallbackMonitor.recordInit("no_workspace", void 0, void 0, {
            hasWorkspaceFile: !!aa.workspace.workspaceFile,
            remoteName: aa.env.remoteName ?? "",
            reason: e
          }), this.updateTrackedStateSnapshot(null), void this.scheduleNoWorkspaceRecheck();
          const n = [];
          for (const e of a) {
            const a = await aa.cursor.getSearchExcludes(e.uri),
              t = {
                path: e.uri.fsPath,
                excludes: a
              };
            qn.debug(`Workspace '${t.path}' with excludes: ${JSON.stringify(t.excludes)}`), n.push(t);
          }
          const t = n.map(e => e.path),
            s = {
              info: (e, a) => {
                qn.info(a);
              },
              error: (e, a) => {
                qn.error(a);
              },
              trace: (e, a) => {
                qn.trace(a);
              },
              crepectlInvocation: (e, a) => {
                oue(a);
              }
            },
            r = await this.resolveMaxInMemoryDocuments_();
          this.disposeGrepClient(), this._grepClient = new o.GrepClient(n, {
            crepectlPath: this._crepectlPath,
            ...(void 0 !== r ? {
              maxInMemoryDocuments: r
            } : {})
          }, s), this._disposeTrackedStateInvalidationSubscription = this.subscribeToTrackedStateInvalidated(this._grepClient, () => {
            this._onDidInvalidateTrackedState.fire(), this.scheduleTrackedStateSnapshotPush();
          }), this._watcherRegistration = this.fileSystemWatcherService.registerClient(this), qn.info("GrepClient initialized successfully"), this._fallbackMonitor.recordInit("success"), this._fallbackMonitor.setIndexStatusProvider(async () => {
            const e = this._grepClient;
            if (!e) return;
            const a = await e.getWorkspaceStatuses();
            if (!a || 0 === a.length) return;
            let n = 0,
              t = 0,
              s = 0,
              o = 0;
            const r = new Map(),
              i = new Map();
            for (const e of a) if (e.ready) n++, s = Math.max(s, e.ready.pending);else {
              t++;
              const a = e.noIndexReason ?? "unknown";
              r.set(a, (r.get(a) ?? 0) + 1), void 0 !== e.noIndexSize && null !== e.noIndexSize && (o = Math.max(o, e.noIndexSize));
              const n = e.bootstrap ?? "ready";
              i.set(n, (i.get(n) ?? 0) + 1);
            }
            const m = e => {
              let a = "",
                n = 0;
              for (const [t, s] of e) s > n && (n = s, a = t);
              return a;
            };
            return {
              ready: n,
              none: t,
              pendingMax: s,
              noneReason: m(r),
              noSnapshotReason: m(i),
              noneSizeMax: o
            };
          }), this.logStructuredInfo(`${iue} cursor-retrieval GrepClient initialized`, {
            reason: e,
            workspaceCount: t.length,
            latencyMs: performance.now() - this.extensionStartedAt
          }), this.pushTrackedStateSnapshot(), this._onDidInvalidateTrackedState.fire();
        } catch (a) {
          qn.error("Failed to initialize GrepClient", a);
          const n = a instanceof Error ? a.name : void 0,
            t = a instanceof Error ? a.message : String(a);
          this._fallbackMonitor.recordInit("construct_threw", n, t), this.logStructuredInfo(`${iue} cursor-retrieval GrepClient initialization failed`, {
            reason: e,
            workspaceCount: aa.workspace.workspaceFolders?.length ?? 0,
            latencyMs: performance.now() - this.extensionStartedAt,
            errorName: n,
            errorMessage: t
          }), this.updateTrackedStateSnapshot(null), this.isTransientIndexIoError(t) && this.scheduleConstructRetry();
        } finally {
          this._grepClientInitInFlight = !1;
        }
      }
      scheduleNoWorkspaceRecheck() {
        if (this._noWorkspaceRecheckScheduled) return;
        this._noWorkspaceRecheckScheduled = !0;
        const e = setTimeout(() => {
          const e = aa.workspace.workspaceFolders;
          e && e.length > 0 && !this._grepClient && !this._grepClientInitInFlight && (this._fallbackMonitor.recordNoWorkspaceRecovered(), this.initializeGrepClient("noWorkspaceRecheck"));
        }, 5e3);
        e.unref?.(), this._disposables.push({
          dispose: () => clearTimeout(e)
        });
      }
      scheduleCrepectlRecheck() {
        if (this._crepectlRecheckScheduled) return;
        this._crepectlRecheckScheduled = !0;
        const e = setTimeout(() => {
          if (this._crepectlPath || this._grepClientServiceStarted) return;
          const e = this._getCrepectlPath();
          e.path && (this._crepectlPath = e.path, this._fallbackMonitor.recordCrepectlRecovered(), this.startGrepClientService("crepectlRecheck"));
        }, 5e3);
        e.unref?.(), this._disposables.push({
          dispose: () => clearTimeout(e)
        });
      }
      isTransientIndexIoError(e) {
        return /io_kind=Some\(/.test(e);
      }
      scheduleConstructRetry() {
        if (this._constructRetryScheduled) return;
        this._constructRetryScheduled = !0;
        const e = setTimeout(() => {
          this._grepClient || this._grepClientInitInFlight || this.retryConstruct();
        }, 5e3);
        e.unref?.(), this._disposables.push({
          dispose: () => clearTimeout(e)
        });
      }
      async retryConstruct() {
        await this.initializeGrepClient("constructRetry"), this._grepClient && this._fallbackMonitor.recordConstructRecovered();
      }
      scheduleTrackedStateSnapshotPush() {
        this.invalidateTrackedStateSnapshotPushes();
        const e = this._trackedStateSnapshotPushVersion;
        this._trackedStateSnapshotPushTimer = setTimeout(() => {
          this._trackedStateSnapshotPushTimer = void 0, this.pushTrackedStateSnapshot(e);
        }, 1300);
      }
      async pushTrackedStateSnapshot(e = ++this._trackedStateSnapshotPushVersion) {
        const a = await this.getTrackedState();
        e === this._trackedStateSnapshotPushVersion && this.updateTrackedStateSnapshot(a);
      }
      invalidateTrackedStateSnapshotPushes() {
        this._trackedStateSnapshotPushVersion++, this._trackedStateSnapshotPushTimer && (clearTimeout(this._trackedStateSnapshotPushTimer), this._trackedStateSnapshotPushTimer = void 0);
      }
      resetTrackedStateSnapshot() {
        this.invalidateTrackedStateSnapshotPushes(), this._latestTrackedStateSnapshot = void 0, this._onDidResetTrackedStateSnapshot.fire();
      }
      updateTrackedStateSnapshot(e) {
        this._latestTrackedStateSnapshot = e, this._onDidUpdateTrackedStateSnapshotEmitter.fire(e);
      }
      logStructuredInfo(e, a) {
        try {
          aa.cursor.logStructuredInfo("agent_exec", e, {
            vscodeSessionId: aa.env.sessionId,
            ...a
          }, rue);
        } catch (e) {}
      }
      getGrepClient() {
        return this._grepClient;
      }
      async tryExternalGitIndexQuery(e, a, n) {
        if (void 0 === this._crepectlPath || !(await this.isLazyExternalGitIndexEnabled())) return null;
        const t = [];
        "string" == typeof n.path && Ile.isAbsolute(n.path) && t.push(n.path);
        for (const a of e) Ile.isAbsolute(a) && t.push(a);
        const s = new Set();
        for (const e of t) {
          if (this.isPathCoveredByWorkspace(e)) continue;
          const t = this.findEnclosingGitRoot(e);
          if (void 0 === t || s.has(t) || this.isPathCoveredByWorkspace(t)) continue;
          if (s.add(t), !this.shouldBuildExternalGitIndex(t)) continue;
          let o = null;
          try {
            o = await this.raceWithTimeout((async () => {
              const e = await this.getExternalGitIndexClient(t);
              return void 0 === e ? null : await e.query([t], a, n);
            })(), 5e3);
          } catch (e) {
            qn.error("External git index query failed:", e);
          }
          if (null !== o) return qn.info(`Served '${a}' from external git index '${t}'`), o;
        }
        return null;
      }
      isLazyExternalGitIndexEnabled() {
        return void 0 === this._lazyExternalGitIndexGate && (this._lazyExternalGitIndexGate = Promise.resolve(aa.cursor.checkFeatureGate("crepe_lazy_external_git_index")).then(e => e, () => !1)), this._lazyExternalGitIndexGate;
      }
      isPathCoveredByWorkspace(e) {
        const a = aa.workspace.workspaceFolders;
        return !!a && a.some(a => {
          const n = a.uri.fsPath;
          return e === n || e.startsWith(n + Ile.sep);
        });
      }
      findEnclosingGitRoot(e) {
        let a;
        try {
          a = jce.statSync(e).isDirectory() ? e : Ile.dirname(e);
        } catch {
          a = Ile.dirname(e);
        }
        if (this._gitRootDiscoveryCache.has(a)) return this._gitRootDiscoveryCache.get(a);
        const n = this.walkToEnclosingGitRoot(a);
        if (this._gitRootDiscoveryCache.size >= 512) {
          const e = this._gitRootDiscoveryCache.keys().next().value;
          void 0 !== e && this._gitRootDiscoveryCache.delete(e);
        }
        return this._gitRootDiscoveryCache.set(a, n), n;
      }
      walkToEnclosingGitRoot(e) {
        let a = e;
        for (let e = 0; e < 64; e++) {
          try {
            if (jce.existsSync(Ile.join(a, ".git"))) return this.isDangerousIndexRoot(a) ? void 0 : a;
          } catch {}
          const e = Ile.dirname(a);
          if (e === a) break;
          a = e;
        }
      }
      isDangerousIndexRoot(e) {
        const a = Ile.resolve(e);
        return a === Ile.parse(a).root || a === Ile.resolve(Cle.homedir());
      }
      raceWithTimeout(e, a) {
        let n;
        const t = new Promise(e => {
          n = setTimeout(() => e(null), a);
        });
        return Promise.race([e, t]).finally(() => {
          void 0 !== n && clearTimeout(n);
        });
      }
      shouldBuildExternalGitIndex(e) {
        if (this._externalGitIndexes.has(e)) return !0;
        const a = Date.now(),
          n = this._externalGitRootHits.get(e);
        return void 0 === n || a - n.windowStart > 6e4 ? (this.pruneExternalHitCounters(a), this._externalGitRootHits.set(e, {
          count: 1,
          windowStart: a
        }), !1) : (n.count++, n.count >= 3 && (this._externalGitRootHits.delete(e), !0));
      }
      pruneExternalHitCounters(e) {
        for (const [a, n] of this._externalGitRootHits) e - n.windowStart > 6e4 && this._externalGitRootHits.delete(a);
        for (; this._externalGitRootHits.size >= 256;) {
          const e = this._externalGitRootHits.keys().next().value;
          if (void 0 === e) break;
          this._externalGitRootHits.delete(e);
        }
      }
      getExternalGitIndexClient(e) {
        const a = this._externalGitIndexes.get(e);
        if (a) return a.lastAccess = Date.now(), a.clientPromise;
        if (void 0 === this._crepectlPath) return Promise.resolve(void 0);
        this.evictExternalGitIndexesToCapacity();
        const n = {
          clientPromise: Promise.resolve(void 0),
          client: void 0,
          watcher: void 0,
          lastAccess: Date.now()
        };
        return n.clientPromise = this.buildExternalGitIndexClient(e, n), this._externalGitIndexes.set(e, n), n.clientPromise;
      }
      async buildExternalGitIndexClient(e, a) {
        try {
          const n = await aa.cursor.getSearchExcludes(aa.Uri.file(e)),
            t = {
              info: (e, a) => {
                qn.info(a);
              },
              error: (e, a) => {
                qn.error(a);
              },
              trace: (e, a) => {
                qn.trace(a);
              },
              crepectlInvocation: (e, a) => {
                oue(a);
              }
            },
            s = new o.GrepClient([{
              path: e,
              excludes: n
            }], {
              crepectlPath: this._crepectlPath,
              maxIndexHoursSinceAccessed: .5
            }, t);
          return this._externalGitIndexes.get(e) !== a ? void s.dispose() : (a.client = s, a.watcher = this.fileSystemWatcherService.watchExternalRoot(e, {
            onDidChange: e => s.onDidChange(e),
            onDidCreate: e => s.onDidCreate(e),
            onDidDelete: e => s.onDidDelete(e)
          }, {
            excludes: n
          }), s);
        } catch (n) {
          return qn.error("Failed to build external git index client:", n), void (this._externalGitIndexes.get(e) === a && this._externalGitIndexes.delete(e));
        }
      }
      evictExternalGitIndexesToCapacity() {
        for (; this._externalGitIndexes.size >= 4;) {
          let e,
            a = 1 / 0;
          for (const [n, t] of this._externalGitIndexes) t.lastAccess < a && (a = t.lastAccess, e = n);
          if (void 0 === e) break;
          this.evictExternalGitIndexEntry(e);
        }
      }
      evictExternalGitIndexEntry(e) {
        const a = this._externalGitIndexes.get(e);
        void 0 !== a && (this._externalGitIndexes.delete(e), a.watcher?.dispose(), a.client?.dispose());
      }
      disposeExternalGitIndexes() {
        for (const e of [...this._externalGitIndexes.keys()]) this.evictExternalGitIndexEntry(e);
        this._externalGitRootHits.clear(), this._gitRootDiscoveryCache.clear();
      }
      dispose() {
        this._onDidInvalidateTrackedState.dispose(), this._onDidUpdateTrackedStateSnapshotEmitter.dispose(), this._onDidResetTrackedStateSnapshot.dispose(), this.disposeGrepClient(), this._disposables.forEach(e => e.dispose()), this._disposables = [];
      }
    }
    const Tue = 0,
      _ue = 1,
      gue = 2,
      kue = 3,
      hue = 4;
    function fue(e) {
      switch (e) {
        case _ue:
        case gue:
        case kue:
        case hue:
          return e;
        default:
          return Tue;
      }
    }
    function vue(e) {
      return e === hue;
    }
    function Eue(e) {
      const a = Zre.createHash("sha256");
      return a.update(e), a.digest("hex");
    }
    class yue {
      constructor() {
        this.ok_ = !1;
      }
      ok() {
        return this.ok_;
      }
      isErr() {
        return !this.ok_;
      }
      error() {
        return this.err ?? "unknown error";
      }
      context(e) {
        return this.ok_ ? this : Cue(`${e}: ${this.err}`);
      }
    }
    class Sue extends yue {
      constructor(e) {
        super(), this.ok_ = !0, this.v = e, this.err = void 0;
      }
    }
    class Rue extends yue {
      constructor(e) {
        super(), this.ok_ = !1, this.err = e, this.v = void 0;
      }
    }
    function Nue(e) {
      return new Sue(e);
    }
    function Cue(e) {
      return new Rue(e);
    }
    async function Iue(e) {
      try {
        return Nue(await e());
      } catch (e) {
        return Ln.warn(e), Cue(e);
      }
    }
    var bue = (e => (e.ShouldIndex = "should-index", e.ShouldNotIndex = "should-not-index", e.FallBackToDefault = "default", e))(bue || {});
    function wue(e, a) {
      if (!a || !a.workspaceUris) return "." + Ile.sep + e;
      if (a.isMultiRoot && e === o.MULTI_ROOT_ABSOLUTE_PATH) return ".";
      let n = Object.keys(a.workspaceUris).find(n => e === a.workspaceUris[n].fsPath);
      if (n) return a.isMultiRoot ? "." + Ile.sep + n : ".";
      if (n = Object.keys(a.workspaceUris).find(n => e.startsWith(a.workspaceUris[n].fsPath + Ile.sep)), !n) return "." + Ile.sep + e;
      const t = a.workspaceUris[n];
      let s = "." + Ile.sep + (a.isMultiRoot ? n + Ile.sep : "") + (0, Ile.relative)(t.fsPath, e).replaceAll("/", Ile.sep);
      return s.endsWith(Ile.sep) && (s = s.slice(0, -1)), s;
    }
    const Aue = "high_level_folder_description.txt";
    class Oue {
      constructor(e, a, n) {
        this.merkleClient = e, this.context = a, this.repoInfo = n, this.abortController = new AbortController();
      }
      async compute() {
        try {
          const e = await this.merkleClient.getImportantPaths(100),
            a = this.context.storageUri;
          if (void 0 === a) return;
          const n = aa.Uri.joinPath(a, Aue);
          Ln.debug(`Computing high level folder description for ${e.length} files at ${n}`);
          try {
            const a = (await aa.workspace.fs.readFile(n)).toString(),
              t = a.split("\n")[0];
            if (void 0 === t || t.length < 3) throw new Error("Invalid file content");
            const s = JSON.parse(t),
              o = Date.now() - 6048e5;
            if (s.timestamp > o) {
              s.paths = e.map(e => wue(e, this.repoInfo));
              const t = a.split("\n").slice(1).join("\n"),
                o = JSON.stringify(s) + "\n" + t;
              return void (await aa.workspace.fs.writeFile(n, Buffer.from(o, "utf8")));
            }
          } catch (e) {
            Ln.warn("Error reading high level folder description. Ignoring.", e);
          }
          const t = {
            timestamp: Date.now() - 5184e5,
            paths: e.map(e => wue(e, this.repoInfo))
          };
          await aa.workspace.fs.writeFile(n, Buffer.from(JSON.stringify(t) + "\n", "utf8")), t.timestamp = Date.now() - 5184e5;
          const s = await this.computeFull(e);
          if (void 0 === s) return;
          const o = JSON.stringify(t) + "\n" + s;
          await aa.workspace.fs.writeFile(n, Buffer.from(o, "utf8"));
        } catch (e) {
          Ln.warn("Error computing high level folder description. Ignoring.", e);
        }
      }
      async computeFull(e) {}
      dispose() {
        this.abortController.abort();
      }
    }
    class Mue {
      constructor(e) {
        this.context = e, this.cachedHighLevelFolderDescription = "(no description available)";
      }
      dispose() {}
      async getHighLevelFolderDescription(e) {
        const a = Date.now();
        return this.cacheTimestamp && a - this.cacheTimestamp < 3e5 || (this.cacheTimestamp = a, this.cachedHighLevelFolderDescription = "(no description available)", this.cachedHighLevelFolderDescription = (await this.actuallyGetHighLevelFolderDescription(e)) ?? "(no description available)"), this.cachedHighLevelFolderDescription;
      }
      async actuallyGetHighLevelFolderDescription(e) {
        const a = this.context.storageUri;
        if (a) {
          const n = aa.Uri.joinPath(a, Aue);
          try {
            const a = (await aa.workspace.fs.readFile(n)).toString(),
              t = a.split("\n")[0],
              s = JSON.parse(t),
              o = a.split("\n").slice(1).join("\n"),
              r = aa.window.tabGroups.all.flatMap(({
                tabs: e
              }) => e.map(e => "uri" in e.input ? e.input.uri : void 0)).filter(e => void 0 !== e).map(a => wue(a.fsPath, e)),
              i = new Set(s.paths);
            r.forEach(e => i.add(e)), s.paths = Array.from(i);
            const m = function (e) {
              e.sort();
              let a = {};
              e.forEach(e => {
                let n = e.split(/\/|\\/),
                  t = a;
                n.forEach((e, a) => {
                  t[e] || (t[e] = a === n.length - 1 ? null : {}), t = t[e];
                });
              });
              let n = "",
                t = (e, a = "") => {
                  for (let s in e) null === e[s] ? n += `${a}${s}\n` : (n += `${a}${s}/\n`, t(e[s], a + "    "));
                };
              return t(a), n;
            }(s.paths);
            return `${m}\n${o && o.length > 0 ? o : "(no description available)"}`;
          } catch (e) {
            return "FileNotFound" === e.code ? void 0 : void Ln.error("Error reading high level folder description", e);
          }
        }
      }
    }
    function Pue(e) {
      if (!(e instanceof oa)) return;
      const a = e.metadata.get("retryafterms");
      if (null !== a && "" !== a.trim()) {
        const e = Number(a);
        if (Number.isFinite(e) && e >= 0) return e;
      }
      const n = e.metadata.get("retry-after");
      if (null === n || "" === n.trim()) return;
      const t = Number(n);
      if (Number.isFinite(t)) return Math.max(0, 1e3 * t);
      const s = Date.parse(n);
      return Number.isNaN(s) ? void 0 : Math.max(0, s - Date.now());
    }
    async function Due(e, a) {
      e <= 0 || a.aborted || (await new Promise(n => {
        let t;
        const s = () => {
          void 0 !== t && clearTimeout(t), a.removeEventListener("abort", s), n();
        };
        t = setTimeout(s, e), a.addEventListener("abort", s, {
          once: !0
        }), a.aborted && s();
      }));
    }
    class Uue {
      constructor() {
        this.isDisposed = !1;
      }
      notify() {
        if (this.isDisposed) return;
        const e = Date.now();
        if (void 0 === this.lastNotificationTime || e - this.lastNotificationTime >= 250) return void this.emit();
        if (void 0 !== this.trailingTimer) return;
        const a = 250 - (e - this.lastNotificationTime);
        this.trailingTimer = setTimeout(() => {
          this.trailingTimer = void 0, this.isDisposed || this.emit();
        }, a);
      }
      dispose() {
        this.isDisposed = !0, void 0 !== this.trailingTimer && (clearTimeout(this.trailingTimer), this.trailingTimer = void 0);
      }
      emit() {
        void 0 !== this.trailingTimer && (clearTimeout(this.trailingTimer), this.trailingTimer = void 0), this.lastNotificationTime = Date.now(), aa.cursor.onDidChangeIndexingStatus();
      }
    }
    class Fue {
      constructor(e, a) {
        this.codebaseId = e, this.indexingStatusNotifier = a, this.currentIndexingJobs = new Array(), this.numChanges = 0, this.numJobsToGo = 0, this.totalNumEmbeddableFiles = 0;
      }
      reset() {
        this.currentIndexingJobs = [], this.numChanges = 0, this.numJobsToGo = 0;
      }
      updateNumJobsToGo(e) {
        0 === this.numJobsToGo && (Ln.debug("Updating num jobs to go because it appears to be 0!"), this.numJobsToGo = this.totalNumEmbeddableFiles), this.numJobsToGo = this.numJobsToGo + e, this.updateProgressBar();
      }
      setNumJobsToGo(e) {
        this.numJobsToGo = e, this.updateProgressBar(), this.indexingStatusNotifier.notify();
      }
      completed() {
        this.numJobsToGo = 0, this.updateProgressBar(), this.indexingStatusNotifier.notify();
      }
      setTotalNumEmbeddableFiles(e) {
        this.totalNumEmbeddableFiles = e;
      }
      async updateProgressBar() {
        const e = await this.getCurrentProgress();
        if (void 0 !== e) return this.numChanges % 60 == 0 && 0 !== this.numChanges && (aa.cursor.updateUploadProgress(e, aa.UploadType.Syncing), this.indexingStatusNotifier.notify()), e;
      }
      async forceUpdateProgressBar() {
        const e = await this.getCurrentProgress();
        void 0 !== e && (aa.cursor.updateUploadProgress(e, aa.UploadType.Syncing), this.indexingStatusNotifier.notify());
      }
      async getCurrentProgress() {
        if (0 === this.totalNumEmbeddableFiles) return;
        Ln.debug("Setting progress", {
          embeddableFiles: this.totalNumEmbeddableFiles,
          jobsToGo: this.numJobsToGo
        });
        return (this.totalNumEmbeddableFiles - this.numJobsToGo) / this.totalNumEmbeddableFiles;
      }
      setJobs(e) {
        this.currentIndexingJobs = e, this.numChanges % 10 != 0 && 0 !== e.length || (this.indexingStatusNotifier.notify(), this.updateProgressBar());
      }
      getJobs() {
        return this.currentIndexingJobs;
      }
      push(e) {
        this.currentIndexingJobs.push(e), this.numChanges += 1, this.numChanges % 5 == 0 && (this.indexingStatusNotifier.notify(), this.updateProgressBar());
      }
      get length() {
        return this.currentIndexingJobs.length;
      }
    }
    function Lue(e, a) {
      const n = Object.entries(e),
        t = Object.entries(a);
      return n.length === t.length && n.every(([e, a]) => t.some(([n, t]) => e === n && a === t));
    }
    class xue {
      constructor(e) {
        this.indexingStatusNotifier = e, this.indexingStatus = {
          case: "loading"
        }, this.suppressIndexedStatus = !1;
      }
      init() {
        this.indexingStatusNotifier.notify();
      }
      setSuppressIndexedStatus(e) {
        this.suppressIndexedStatus !== e && (this.suppressIndexedStatus = e, this.set(this.indexingStatus));
      }
      isSuppressingIndexedStatus() {
        return this.suppressIndexedStatus;
      }
      set(e) {
        const a = this.suppressIndexedStatus ? {
          case: "not-indexed"
        } : e;
        Lue(this.indexingStatus, a) || (this.indexingStatus = a, this.indexingStatusNotifier.notify());
      }
      get() {
        return this.indexingStatus;
      }
    }
    class Gue {
      constructor(e) {
        this.indexingStatusNotifier = e, this.indexingStatus = {
          case: "loading"
        };
      }
      init() {
        this.indexingStatusNotifier.notify();
      }
      set(e) {
        Lue(this.indexingStatus, e) || (this.indexingStatus = e, this.indexingStatusNotifier.notify());
      }
      get() {
        return this.indexingStatus;
      }
    }
    class Bue {
      constructor(e) {
        this.context = e;
      }
      getIndexingStatusKey(e) {
        return `${`map/${e.legacyRepoName}/${e.repoOwner}`}/indexingStatus`;
      }
      get(e) {
        const a = this.getIndexingStatusKey(e);
        return this.context.workspaceState.get(a, void 0);
      }
      set(e, a) {
        const n = this.getIndexingStatusKey(e);
        this.context.workspaceState.update(n, a);
      }
    }
    function que(e, a, n, t) {
      a.set(e), void 0 !== t && (a.isSuppressingIndexedStatus() ? n.set(t, void 0) : "synced" === e.case ? n.set(t, {
        globalStatus: e,
        progress: 100
      }) : ["loading", "indexing-setup", "indexing-init-from-similar-codebase", "indexing"].includes(e.case) || n.set(t, void 0));
    }
    const Vue = "aes-256-ctr",
      Wue = /([./\\])/,
      Hue = /([{}/\\.,])/;
    function $ue() {
      return Zre.randomBytes(32).toString("base64url");
    }