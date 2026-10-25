class zTe {
      constructor(e, a, n) {
        this.context = e, this.requestTracker = a, this.disposables = [], this.lastSeenReflogLineCountByWorkTreeRoot = new Map(), this.processedCommitKeys = new YTe({
          max: 4096
        }), this.watcherByWorkTreeRoot = new Map(), this.scanDebounceHandleByWorkTreeRoot = new Map(), this.workTreeToGitDirCache = new YTe({
          max: 512
        }), this.workTreeToCommonDirCache = new YTe({
          max: 512
        }), this.fsPathToWorkTreeRootCache = new YTe({
          max: 4096
        }), this.requestBaselineByWorkTreeRoot = new Map(), this.baselineComputationPromiseByRequestId = new Map(), this.isAncestorCache = new YTe({
          max: 8192
        }), this.fileContentCache = new YTe({
          maxSize: 104857600,
          sizeCalculation: e => "string" === e.case ? Buffer.byteLength(e.value, "utf8") + 1 : 1
        }), this.gitAPI = n, this.disposables.push(this.requestTracker.onDidFinishProcessingQueue(e => {
          this.fileContentCache.clear();
        }));
      }
      async getEarliestActiveRequestStartUnixMillisecondsForRepoCommonDir(e, a) {
        let n = null;
        for (const t of this.requestTracker.requestTrackingCache.values()) if (!this.isDoneTracking(t, a)) for (const a of t.requestFiles) {
          const s = (await this.resolveWorkTreeRootForPath(a.fsPath)) ?? ("gitInfo" === a.gitInfo?.info?.case ? a.gitInfo.info.value.gitRoot : null);
          if (!s) continue;
          if ((await this.resolveGitCommonDirForWorkTree(s)) !== e) continue;
          const o = t.startTrackingDateUnixMilliseconds;
          n = null === n ? o : Math.min(n, o);
          break;
        }
        return n;
      }
      track(e, a) {
        this.ensureWatchersForRequest(e).catch(e => {
          Wn.error("[online-metrics] failed to set up git watchers", e);
        }), this.ensureBaselinesForRequest(e).catch(e => {
          Wn.error("[online-metrics] failed to compute request baseline", e);
        });
      }
      isDoneTracking(e, a) {
        return e.numCommitsTracked >= a.numCommitsTracked;
      }
      async ensureWatchersForRequest(e) {
        if (!this.gitAPI) return;
        const a = await this.requestTracker.getConfig();
        if (this.isDoneTracking(e, a)) return;
        const n = new Set(),
          t = aa.workspace.workspaceFolders ?? [];
        for (const e of t) n.add(e.uri.fsPath);
        for (const a of e.requestFiles) {
          const e = await this.resolveWorkTreeRootForPath(a.fsPath);
          e ? n.add(e) : "gitInfo" === a.gitInfo?.info?.case && n.add(a.gitInfo.info.value.gitRoot);
        }
        for (const e of n) await this.ensureWatcherForWorkTreeRoot(e);
      }
      async ensureWatcherForWorkTreeRoot(e) {
        if (this.watcherByWorkTreeRoot.has(e)) return;
        if (!this.gitAPI) return;
        const a = await this.resolveGitDirForWorkTree(e);
        if (!a) return;
        const n = new aa.RelativePattern(aa.Uri.file(a), "logs/**"),
          t = aa.workspace.createFileSystemWatcher(n),
          s = () => {
            this.scheduleScanForWorkTreeRoot(e);
          };
        this.disposables.push(t.onDidChange(s)), this.disposables.push(t.onDidCreate(s)), this.disposables.push(t.onDidDelete(s)), this.disposables.push(t), this.watcherByWorkTreeRoot.set(e, t), this.scheduleScanForWorkTreeRoot(e);
      }
      scheduleScanForWorkTreeRoot(e) {
        const a = this.scanDebounceHandleByWorkTreeRoot.get(e);
        void 0 !== a && clearTimeout(a);
        const n = setTimeout(() => {
          this.scanDebounceHandleByWorkTreeRoot.delete(e), this.scanWorkTreeRootForCommits(e).catch(e => {
            Wn.error("[online-metrics] git scan failed", e);
          });
        }, 250);
        this.scanDebounceHandleByWorkTreeRoot.set(e, n);
      }
      async scanWorkTreeRootForCommits(e) {
        const a = await this.requestTracker.getConfig(),
          n = await this.getNewCommitsForWorkTree(e);
        for (const t of n) await this.processCommitDetected({
          config: a,
          workTreeRoot: e,
          commitHash: t,
          commitDateUnixMilliseconds: Date.now()
        });
      }
      async resolveWorkTreeRootForPath(e) {
        const a = this.fsPathToWorkTreeRootCache.get(e);
        if (void 0 !== a) return "value" === a.case ? a.value : null;
        let n = Ile.dirname(e);
        const t = Ile.parse(n).root;
        for (;;) {
          const a = Ile.join(n, ".git");
          try {
            return await jce.promises.stat(a), this.fsPathToWorkTreeRootCache.set(e, {
              case: "value",
              value: n
            }), n;
          } catch {}
          if (n === t) break;
          const s = Ile.dirname(n);
          if (s === n) break;
          n = s;
        }
        return this.fsPathToWorkTreeRootCache.set(e, {
          case: "none"
        }), null;
      }
      async resolveGitDirForWorkTree(e) {
        const a = this.workTreeToGitDirCache.get(e);
        if (void 0 !== a) return "value" === a.case ? a.value : null;
        const n = Ile.join(e, ".git");
        try {
          const a = await jce.promises.stat(n);
          if (a.isDirectory()) return this.workTreeToGitDirCache.set(e, {
            case: "value",
            value: n
          }), n;
          if (a.isFile()) {
            const a = (await jce.promises.readFile(n, "utf8")).split(/\r?\n/, 1)[0] ?? "",
              t = "gitdir:";
            if (!a.startsWith(t)) return this.workTreeToGitDirCache.set(e, {
              case: "none"
            }), null;
            const s = a.slice(t.length).trim();
            if (0 === s.length) return this.workTreeToGitDirCache.set(e, {
              case: "none"
            }), null;
            const o = Ile.isAbsolute(s) ? s : Ile.resolve(e, s);
            return this.workTreeToGitDirCache.set(e, {
              case: "value",
              value: o
            }), o;
          }
        } catch {}
        return this.workTreeToGitDirCache.set(e, {
          case: "none"
        }), null;
      }
      async resolveGitCommonDirForWorkTree(e) {
        const a = this.workTreeToCommonDirCache.get(e);
        if (void 0 !== a) return "value" === a.case ? a.value : null;
        if (!this.gitAPI) return this.workTreeToCommonDirCache.set(e, {
          case: "none"
        }), null;
        const n = await this.resolveGitDirForWorkTree(e);
        if (!n) return this.workTreeToCommonDirCache.set(e, {
          case: "none"
        }), null;
        const t = ["--git-dir", n, "--work-tree", e];
        try {
          const a = (await this.gitAPI.rawGit.exec(e, [...t, "rev-parse", "--git-common-dir"])).stdout.trim();
          if (!a) return this.workTreeToCommonDirCache.set(e, {
            case: "none"
          }), null;
          const s = Ile.isAbsolute(a) ? a : Ile.resolve(n, a),
            o = await jce.promises.realpath(s).catch(() => s);
          return this.workTreeToCommonDirCache.set(e, {
            case: "value",
            value: o
          }), o;
        } catch {
          return this.workTreeToCommonDirCache.set(e, {
            case: "none"
          }), null;
        }
      }
      async resolveBranchForWorkTree(e) {
        if (!this.gitAPI) return "";
        const a = await this.resolveGitDirForWorkTree(e);
        if (!a) return "";
        const n = ["--git-dir", a, "--work-tree", e];
        try {
          return (await this.gitAPI.rawGit.exec(e, [...n, "symbolic-ref", "--short", "-q", "HEAD"])).stdout.trim();
        } catch {
          return "";
        }
      }
      async revParseHeadForWorkTree(e) {
        if (!this.gitAPI) return null;
        const a = await this.resolveGitDirForWorkTree(e);
        if (!a) return null;
        try {
          return (await this.gitAPI.rawGit.exec(e, ["--git-dir", a, "--work-tree", e, "rev-parse", "HEAD"])).stdout.trim();
        } catch {
          return null;
        }
      }
      async ensureBaselinesForRequest(e) {
        if (!this.gitAPI) return;
        const a = e.agentRequestId,
          n = this.baselineComputationPromiseByRequestId.get(a);
        if (void 0 !== n) return void (await n);
        const t = (async () => {
          const n = this.requestBaselineByWorkTreeRoot.get(a) ?? new Map(),
            t = new Set(),
            s = new Map();
          for (const a of e.requestFiles) {
            const e = await this.resolveWorkTreeRootForPath(a.fsPath);
            e ? (t.add(e), s.set(a.fsPath, e)) : "gitInfo" === a.gitInfo?.info?.case && (t.add(a.gitInfo.info.value.gitRoot), s.set(a.fsPath, a.gitInfo.info.value.gitRoot));
          }
          for (const a of t) {
            if (n.has(a)) continue;
            const t = await this.resolveGitCommonDirForWorkTree(a);
            if (!t) continue;
            let o = null;
            for (const n of e.requestFiles) {
              if (s.get(n.fsPath) === a && "gitInfo" === n.gitInfo?.info?.case) {
                const e = n.gitInfo.info.value.commitHash;
                if (e && e.trim().length > 0) {
                  o = e.trim();
                  break;
                }
              }
            }
            if (null === o) for (const n of e.deduplicatedGitInfos) if ("gitInfo" === n.info?.case) {
              const e = n.info.value.gitRoot,
                t = n.info.value.commitHash;
              if (e === a && t && t.trim().length > 0) {
                o = t.trim();
                break;
              }
            }
            null === o && (o = await this.revParseHeadForWorkTree(a)), o && n.set(a, {
              commonDir: t,
              baseCommit: o
            });
          }
          this.requestBaselineByWorkTreeRoot.set(a, n);
        })();
        this.baselineComputationPromiseByRequestId.set(a, t);
        try {
          await t;
        } finally {
          this.baselineComputationPromiseByRequestId.delete(a);
        }
      }
      async isAncestorCommit(e) {
        if (e.ancestorCommit === e.descendantCommit) return !0;
        const a = `${e.repoCommonDir}\0${e.ancestorCommit}\0${e.descendantCommit}`,
          n = this.isAncestorCache.get(a);
        if (void 0 !== n) return n;
        if (!this.gitAPI) return this.isAncestorCache.set(a, !1), !1;
        try {
          const n = 0 === (await this.gitAPI.rawGit.exec(e.cwd, ["--git-dir", e.repoCommonDir, "merge-base", "--is-ancestor", e.ancestorCommit, e.descendantCommit])).exitCode;
          return this.isAncestorCache.set(a, n), n;
        } catch {
          return this.isAncestorCache.set(a, !1), !1;
        }
      }
      async getNewCommitsForWorkTree(e) {
        if (!this.gitAPI) return [];
        const a = await this.resolveGitDirForWorkTree(e);
        if (!a) return [];
        const n = await this.resolveGitCommonDirForWorkTree(e);
        if (!n) return [];
        const t = Ile.join(a, "logs", "HEAD");
        let s;
        try {
          s = await jce.promises.readFile(t, "utf8");
        } catch {
          return [];
        }
        const o = s.split(/\r?\n/).filter(Boolean),
          r = this.lastSeenReflogLineCountByWorkTreeRoot.get(e);
        if (void 0 === r) {
          const a = await this.requestTracker.getConfig(),
            t = await this.getEarliestActiveRequestStartUnixMillisecondsForRepoCommonDir(n, a),
            s = [],
            r = new Set();
          for (const e of o) {
            const a = e.split("\t"),
              n = a[0] ?? "";
            if (!a.slice(1).join("\t").startsWith("commit")) continue;
            const o = n.split(" ").filter(Boolean);
            if (o.length < 4) continue;
            const i = o[1] ?? "",
              m = o[o.length - 2] ?? "",
              d = Number.parseInt(m, 10);
            if (!i || !Number.isFinite(d)) continue;
            null !== t && 1e3 * d < t || r.has(i) || (r.add(i), s.push(i));
          }
          return this.lastSeenReflogLineCountByWorkTreeRoot.set(e, o.length), s;
        }
        if (o.length < r) return this.lastSeenReflogLineCountByWorkTreeRoot.set(e, o.length), [];
        const i = o.slice(r);
        this.lastSeenReflogLineCountByWorkTreeRoot.set(e, o.length);
        const m = [],
          d = new Set();
        for (const e of i) {
          const a = e.split("\t"),
            n = a[0] ?? "",
            t = a.slice(1).join("\t"),
            s = n.split(" ").filter(Boolean);
          if (s.length < 2) continue;
          const o = s[1] ?? "";
          o && t.startsWith("commit") && (d.has(o) || (d.add(o), m.push(o)));
        }
        return m;
      }
      async showFileAtCommit(e) {
        if (!this.gitAPI) return null;
        const a = `${e.commitHash}:${e.relativePathPosix}`;
        try {
          return (await this.gitAPI.rawGit.exec(e.workTreeRoot, ["--git-dir", e.repoCommonDir, "show", a])).stdout;
        } catch {
          return null;
        }
      }
      async processCommitDetected(e) {
        const a = await this.resolveGitCommonDirForWorkTree(e.workTreeRoot);
        if (!a) return;
        const n = `${a}\0${e.commitHash}`;
        if (!0 === this.processedCommitKeys.get(n)) return;
        this.processedCommitKeys.set(n, !0);
        const t = await this.resolveBranchForWorkTree(e.workTreeRoot);
        for (const [n, s] of this.requestTracker.requestTrackingCache) {
          if (this.isDoneTracking(s, e.config)) continue;
          await this.ensureBaselinesForRequest(s);
          const o = this.requestBaselineByWorkTreeRoot.get(n);
          if (!o) continue;
          const r = new Set();
          for (const [n, t] of o.entries()) {
            if (t.commonDir !== a) continue;
            (await this.isAncestorCommit({
              repoCommonDir: a,
              ancestorCommit: t.baseCommit,
              descendantCommit: e.commitHash,
              cwd: e.workTreeRoot
            })) && r.add(n);
          }
          if (0 === r.size) continue;
          const i = new Map();
          for (const e of s.requestFiles) {
            const a = (await this.resolveWorkTreeRootForPath(e.fsPath)) ?? ("gitInfo" === e.gitInfo?.info?.case ? e.gitInfo.info.value.gitRoot : null);
            a && r.has(a) && i.set(e.fsPath, a);
          }
          if (0 === i.size) continue;
          const m = s.numCommitsTracked + 1;
          s.numCommitsTracked = m, await this.requestTracker.persistRequestMetadata(n);
          const d = new Map();
          for (const a of i.values()) d.set(a, {
            branch: t,
            commitHash: e.commitHash
          });
          const l = new Map();
          for (const e of s.requestFiles) {
            const a = i.get(e.fsPath) ?? null;
            l.set(e.fsPath, LTe({
              gitRoot: a,
              gitRootToHead: d
            }));
          }
          await this.requestTracker.queueSnapshot({
            requestId: n,
            name: `commit-${m}`,
            readFile: async n => {
              const t = l.get(n);
              if ("gitInfo" !== t?.info?.case) return {
                case: "contents",
                contents: null
              };
              const s = t.info.value.gitRoot,
                o = t.info.value.commitHash,
                r = await this.resolveGitCommonDirForWorkTree(s);
              if (!r || r !== a) return {
                case: "contents",
                contents: null
              };
              const i = Ile.relative(s, n);
              if (i.startsWith("..") || Ile.isAbsolute(i)) return {
                case: "contents",
                contents: null
              };
              const m = i.split(Ile.sep).join("/"),
                d = `${a}\0${m}\0${o}`,
                p = this.fileContentCache.get(d);
              if (p) return JTe(p);
              try {
                if ((await jce.promises.stat(n)).size > e.config.tooBigFileSizeBytes) return this.fileContentCache.set(d, {
                  case: "tooBig"
                }), {
                  case: "tooBig"
                };
              } catch {}
              const c = await (async () => {
                const n = await this.showFileAtCommit({
                  workTreeRoot: s,
                  repoCommonDir: a,
                  commitHash: o,
                  relativePathPosix: m
                });
                return null === n ? {
                  case: "null"
                } : Buffer.byteLength(n, "utf8") > e.config.tooBigFileSizeBytes ? {
                  case: "tooBig"
                } : {
                  case: "string",
                  value: n
                };
              })();
              return this.fileContentCache.set(d, c), JTe(c);
            },
            gitInfos: l,
            snapshotDateUnixMilliseconds: e.commitDateUnixMilliseconds
          });
        }
      }
      dispose() {
        for (const e of this.disposables) e.dispose();
        for (const e of this.scanDebounceHandleByWorkTreeRoot.values()) clearTimeout(e);
      }
    }
    class XTe {
      constructor(e, a) {
        this.context = e, this.requestTracker = a, this.pendingSnapshotTimers = new Set(), this.isDisposed = !1;
      }
      track(e, a) {
        if (!this.isDisposed) for (const n of a.timeIntervalsTrackedMinutes) {
          const t = 6e4 * n - (Date.now() - e.startTrackingDateUnixMilliseconds);
          if (t > 0) {
            const s = setTimeout(async () => {
              this.pendingSnapshotTimers.delete(s);
              try {
                this.requestTracker.queueSnapshot({
                  requestId: e.agentRequestId,
                  name: `time-${n}`,
                  readFile: async e => {
                    try {
                      if ((await d.promises.stat(e)).size > a.tooBigFileSizeBytes) return {
                        case: "tooBig"
                      };
                      return {
                        case: "contents",
                        contents: await d.promises.readFile(e, "utf8")
                      };
                    } catch (e) {
                      return {
                        case: "contents",
                        contents: null
                      };
                    }
                  },
                  gitInfos: await this.requestTracker.getGitInfos(e.requestFiles.map(e => e.fsPath)),
                  snapshotDateUnixMilliseconds: Date.now()
                });
              } catch (e) {
                Wn.error("Failed to queue rl-5 snapshot", e);
              }
            }, t);
            this.pendingSnapshotTimers.add(s);
          }
        }
      }
      isDoneTracking(e, a) {
        const n = Math.max(...a.timeIntervalsTrackedMinutes);
        return Date.now() - e.startTrackingDateUnixMilliseconds >= 1e3 * n * 60;
      }
      dispose() {
        this.isDisposed = !0;
        for (const e of this.pendingSnapshotTimers) clearTimeout(e);
        this.pendingSnapshotTimers.clear();
      }
    }
    function QTe(e) {
      return null === e ? [] : e.split("\n").map(e => e.endsWith("\r") ? e.slice(0, -1) : e);
    }
    class ZTe {
      constructor(e, a, n, t) {
        this.context = e, this.diffService = a, this.backendClientService = n, this.gitAPI = t, this.requestTrackingCache = new Map(), this.specificRequestTrackers = [], this.isDisposed = !1, this.abortController = new AbortController(), this.onDidFinishProcessingQueueEmitter = new aa.EventEmitter(), this.onDidFinishProcessingQueue = this.onDidFinishProcessingQueueEmitter.event, this.disposables = [], this.queue = [], this.isQueueProcessing = !1, this.disposables.push(aa.commands.registerCommand(Ze, e => {
          this.startTrackingRequest(e).catch(e => {
            Wn.error("Failed to start tracking request", e);
          });
        })), this.specificRequestTrackers.push(new zTe(this.context, this, this.gitAPI)), this.specificRequestTrackers.push(new XTe(this.context, this)), this.loadCache().catch(e => {
          Wn.error("Failed to load cache", e);
        });
      }
      async loadCache() {
        const e = await this.getConfig(),
          a = this.globalStoragePath();
        if (await jce.promises.stat(a).then(e => e.isDirectory()).catch(e => !1)) {
          const e = [],
            n = await jce.promises.readdir(a, {
              withFileTypes: !0
            });
          for (const t of n) if (t.isDirectory()) try {
            const n = Ile.join(a, t.name, "metadata.json"),
              s = await jce.promises.readFile(n, "utf8"),
              o = iie.fromJsonString(s);
            e.push(o);
          } catch (e) {
            await jce.promises.rm(Ile.join(a, t.name), {
              recursive: !0,
              force: !0
            });
          }
          const t = await this.getRequestIdsToPurge(e);
          t.push(...e.filter(e => 0 === e.workspaceId.length).map(e => e.agentRequestId));
          for (const e of t) await this.deleteRequest(e);
          for (const a of e) a.workspaceId === aa.cursor.workspaceId() && this.requestTrackingCache.set(a.agentRequestId, a);
        }
        for (const a of this.requestTrackingCache.values()) {
          if (this.isDisposed) return;
          for (const n of this.specificRequestTrackers) n.track(a, e);
        }
      }
      async computeDiff(e, a, n) {
        const t = await this.diffService.computeLinesDiff({
          original: e,
          modified: a,
          ignoreTrimWhitespace: !0,
          maxComputationTimeMs: 500,
          skipDiffRefinement: !0
        });
        let s = Math.max(0, ...n.values()) + 1e6;
        return {
          timedOut: t.timedOut,
          changes: t.changes.map(e => ({
            originalEndLineNumberExclusiveOneIndexed: e.originalRange.endLineNumberExclusiveOneIndexed,
            originalStartLineNumberOneIndexed: e.originalRange.startLineNumberOneIndexed,
            modifiedEndLineNumberExclusiveOneIndexed: e.modifiedRange.endLineNumberExclusiveOneIndexed,
            modifiedStartLineNumberOneIndexed: e.modifiedRange.startLineNumberOneIndexed,
            addedLines: a.slice(e.modifiedRange.startLineNumberOneIndexed - 1, e.modifiedRange.endLineNumberExclusiveOneIndexed - 1),
            tokenizedAddedLines: (() => {
              const t = [];
              for (let o = e.modifiedRange.startLineNumberOneIndexed - 1; o < e.modifiedRange.endLineNumberExclusiveOneIndexed - 1; o++) {
                const e = a[o],
                  r = n.get(e);
                void 0 !== r ? t.push(r) : (n.set(e, s), t.push(s), s++);
              }
              return t;
            })()
          }))
        };
      }
      globalStoragePath() {
        return Ile.join(this.context.globalStoragePath, "checkpoints");
      }
      storagePath(e) {
        return Ile.join(this.globalStoragePath(), e);
      }
      async getConfig() {
        const e = Date.now();
        if (void 0 !== this.configCache && this.configCache.expiresAt > e) return this.configCache.value;
        const a = await aa.commands.executeCommand($e.GetCachedServerConfig),
          n = a?.onlineMetricsConfig ?? new lie({});
        return this.configCache = {
          value: n,
          expiresAt: e + 3e5
        }, n;
      }
      async getGitInfos(e) {
        const a = [],
          n = new Set();
        for (const t of e) {
          const e = this.gitAPI?.getRepository(aa.Uri.file(t))?.rootUri.fsPath ?? null;
          a.push({
            fsPath: t,
            gitRoot: e
          }), null !== e && n.add(e);
        }
        const t = new Map();
        for (const e of n) try {
          const a = this.gitAPI?.getRepository(aa.Uri.file(e))?.state.HEAD;
          a?.name && a.commit && t.set(e, {
            branch: a.name,
            commitHash: a.commit
          });
        } catch (a) {
          Wn.warn(`Failed to get head for git root ${e}`, a);
        }
        const s = new Map();
        for (const {
          fsPath: e,
          gitRoot: n
        } of a) s.set(e, LTe({
          gitRoot: n,
          gitRootToHead: t
        }));
        return s;
      }
      async startTrackingRequest(e) {
        if (0 === e.files.length) return;
        const a = Date.now(),
          n = await this.getConfig();
        await this.maybeCleanStorage();
        const t = await this.getGitInfos(e.files.map(e => e.fsPath)),
          s = this.storagePath(e.requestId);
        await jce.promises.mkdir(s, {
          recursive: !0
        });
        const o = Ile.join(s, "files");
        await jce.promises.mkdir(o, {
          recursive: !0
        });
        const r = Ile.join(s, "diffs");
        await jce.promises.mkdir(r, {
          recursive: !0
        });
        const i = [];
        let m = 0;
        for (const a of e.files) {
          const e = Ble();
          if (a.tooBig) {
            i.push({
              fsPath: a.fsPath,
              fileUuid: e,
              gitInfo: t.get(a.fsPath),
              tooBig: !0
            });
            continue;
          }
          const n = Ile.join(o, e);
          null !== a.startContents && (await jce.promises.writeFile(n, a.startContents), m += a.startContents?.length ?? 0);
          const s = QTe(a.startContents),
            d = new Map();
          let l = 1;
          for (let e = 0; e < s.length; e++) {
            const a = s[e];
            d.has(a) || (d.set(a, l), l++);
          }
          const p = QTe(a.endContents),
            c = await this.computeDiff(s, p, d),
            u = {
              fsPath: a.fsPath,
              fileUuid: e,
              fileSizeBytes: a.endContents?.length ?? 0,
              numLines: p.length,
              kind: null === a.startContents ? tie.ADDED : null === a.endContents ? tie.DELETED : tie.MODIFIED,
              diffTimedOut: c.timedOut,
              diffChanges: c.changes,
              gitInfo: t.get(a.fsPath)
            },
            T = Ile.join(r, e),
            _ = new nie(u).toJsonString();
          await jce.promises.writeFile(T, _), m += _.length, i.push({
            fsPath: a.fsPath,
            fileUuid: e,
            gitInfo: t.get(a.fsPath),
            tooBig: !1
          });
        }
        const d = new Map();
        for (const e of t.values()) "gitInfo" === e.info?.case && d.set(e.info.value.gitRoot, e);
        const l = {
            agentRequestId: e.requestId,
            requestFiles: i,
            deduplicatedGitInfos: Array.from(d.values()),
            numCommitsTracked: 0,
            startTrackingDateUnixMilliseconds: a,
            fileSizeBytes: m,
            workspaceId: aa.cursor.workspaceId() ?? ""
          },
          p = new iie(l);
        await jce.promises.writeFile(Ile.join(s, "metadata.json"), p.toJsonString()), this.requestTrackingCache.set(e.requestId, p), await this.queueSnapshot({
          requestId: e.requestId,
          name: "initial",
          readFile: async a => {
            const n = e.files.find(e => e.fsPath === a);
            return n ? {
              case: "contents",
              contents: n.endContents
            } : (Wn.error(`File ${a} not found in args.files. Should not happen!`), {
              case: "contents",
              contents: null
            });
          },
          gitInfos: t,
          snapshotDateUnixMilliseconds: a
        });
        for (const e of this.specificRequestTrackers) e.track(p, n);
      }
      async deleteRequest(e) {
        try {
          const a = this.storagePath(e);
          await jce.promises.rm(a, {
            recursive: !0,
            force: !0
          }), this.requestTrackingCache.delete(e);
        } catch (a) {
          Wn.error(`Failed to delete request ${e}`, a);
        }
      }
      async getRequestIdsToPurge(e) {
        const a = await this.getConfig(),
          n = [];
        let t = 0;
        const s = [];
        for (const o of e) Date.now() - o.startTrackingDateUnixMilliseconds > 1e3 * a.maxRequestRetentionSeconds || this.specificRequestTrackers.every(e => e.isDoneTracking(o, a)) ? n.push(o.agentRequestId) : (t += o.fileSizeBytes, s.push({
          requestId: o.agentRequestId,
          date: o.startTrackingDateUnixMilliseconds,
          sizeBytes: o.fileSizeBytes
        }));
        if (s.length > a.maxRequestsTracked || t > 1024 * a.maxRequestsTrackedMb * 1024) {
          s.sort((e, a) => e.date - a.date);
          for (let e = 0; e < s.length - a.maxRequestsTracked; e++) n.push(s[e].requestId), t -= s[e].sizeBytes;
          for (; t > 1024 * a.maxRequestsTrackedMb * 1024;) {
            const e = s.shift();
            if (void 0 === e) break;
            t -= e.sizeBytes, n.push(e.requestId);
          }
        }
        return n;
      }
      async maybeCleanStorage() {
        const e = await this.getRequestIdsToPurge(Array.from(this.requestTrackingCache.values()));
        for (const a of e) await this.deleteRequest(a);
      }
      async queueSnapshot(e) {
        for (this.queue.push(e); this.queue.length > 2e3;) this.queue.shift();
        this.processQueue();
      }
      processQueue() {
        this.isDisposed ? this.queue.length = 0 : this.isQueueProcessing || (async () => {
          if (0 === this.queue.length) return void this.onDidFinishProcessingQueueEmitter.fire();
          this.isQueueProcessing = !0;
          const e = Ble();
          try {
            const a = this.queue.shift();
            if (void 0 === a) return;
            await this.sendSnapshot(a, e);
          } catch (a) {
            Wn.error(`Failed to process queue element ${e}, continuing`, a);
          } finally {
            this.isQueueProcessing = !1, this.processQueue();
          }
        })().catch(e => {
          Wn.error("Failed to process queue", e);
        });
      }
      async persistRequestMetadata(e) {
        const a = this.requestTrackingCache.get(e);
        if (void 0 === a) return;
        const n = this.storagePath(e);
        (await jce.promises.stat(n).then(e => e.isDirectory()).catch(e => !1)) && (await jce.promises.writeFile(Ile.join(n, "metadata.json"), a.toJsonString()));
      }
      async sendSnapshot(e, a) {
        const n = await this.getConfig();
        if (!n.enabled) return;
        Wn.debug("Processing request", {
          requestId: e.requestId,
          name: e.name
        });
        const t = await this.getRequestMetadata(e.requestId),
          s = [],
          o = new Set();
        for (const e of t.requestFiles) e.tooBig && o.add(e.fsPath);
        for (const a of t.requestFiles) {
          if (o.has(a.fsPath)) continue;
          const n = await e.readFile(a.fsPath);
          "tooBig" !== n.case ? s.push({
            fsPath: a.fsPath,
            contents: n.contents,
            sizeBytes: n.contents ? n.contents.length : 0
          }) : o.add(a.fsPath);
        }
        const r = [],
          i = [];
        for (const a of t.requestFiles) {
          if (o.has(a.fsPath)) continue;
          const t = await (async () => {
              const n = Ile.join(this.storagePath(e.requestId), "diffs", a.fileUuid),
                t = await jce.promises.readFile(n, "utf8");
              return nie.fromJsonString(t);
            })(),
            m = await (async () => {
              if (t.kind === tie.ADDED) return null;
              const n = Ile.join(this.storagePath(e.requestId), "files", a.fileUuid);
              return await jce.promises.readFile(n, "utf8");
            })(),
            d = s.find(e => e.fsPath === a.fsPath);
          if (void 0 === d) {
            Wn.error(`File ${a.fsPath} not found in newFiles. Should not happen!`);
            continue;
          }
          const l = QTe(d.contents),
            p = QTe(m),
            c = new Map();
          let u = 1;
          for (let e = 0; e < p.length; e++) {
            const a = p[e];
            c.has(a) || (c.set(a, u), u++);
          }
          for (const e of t.diffChanges) for (let a = 0; a < e.tokenizedAddedLines.length; a++) {
            const n = e.tokenizedAddedLines.at(a),
              t = e.addedLines.at(a);
            void 0 !== t && void 0 !== n && c.set(t, n);
          }
          const T = await this.computeDiff(p, l, c),
            _ = {
              fsPath: a.fsPath,
              fileUuid: a.fileUuid,
              fileSizeBytes: d.sizeBytes,
              numLines: l.length,
              diffTimedOut: T.timedOut,
              diffChanges: T.changes,
              kind: 0 === l.length ? tie.DELETED : 0 === p.length ? tie.ADDED : tie.MODIFIED,
              gitInfo: e.gitInfos.get(a.fsPath)
            };
          if (!n.sendFullAddedLinesInDiffChanges) {
            for (const e of _.diffChanges) e.addedLines = [];
            for (const e of t.diffChanges) e.addedLines = [];
          }
          n.sendOriginalFileContentsForInitialSnapshot && "initial" === e.name && (t.originalFileContents = m ?? void 0), r.push(_), i.push(t);
        }
        const m = {
            agentRequestId: t.agentRequestId,
            fileSnapshots: r,
            initialFileSnapshots: i,
            name: e.name,
            snapshotDateUnixMilliseconds: e.snapshotDateUnixMilliseconds,
            tooBigFiles: Array.from(o)
          },
          d = new aie(m);
        if (this.isDisposed) return;
        const l = await this.backendClientService.getOnlineMetricsClient();
        var p;
        this.isDisposed || (await l.reportAgentSnapshot(d, {
          headers: (p = a, {
            "X-Request-ID": p,
            "X-Amzn-Trace-Id": `Root=${p}`
          }),
          signal: this.abortController.signal
        }));
      }
      async getRequestMetadata(e) {
        const a = this.requestTrackingCache.get(e);
        if (a) return a;
        const n = Ile.join(this.storagePath(e), "metadata.json"),
          t = await jce.promises.readFile(n, "utf8"),
          s = iie.fromJsonString(t);
        return this.requestTrackingCache.set(e, s), s;
      }
      dispose() {
        this.isDisposed = !0, this.abortController.abort(), this.queue.length = 0, this.requestTrackingCache.clear();
        for (const e of this.disposables) e.dispose();
        for (const e of this.specificRequestTrackers) e.dispose();
      }
    }
    class e_e {
      constructor() {
        this.disposables = new Set(), this._isDisposed = !1;
      }
      get isDisposed() {
        return this._isDisposed;
      }
      add(e) {
        if (Object.is(e, this)) throw new Error("Cannot add a DisposableStore to itself");
        return this._isDisposed ? e.dispose() : this.disposables.add(e), e;
      }
      dispose() {
        this._isDisposed || (this._isDisposed = !0, this.clear());
      }
      clear() {
        const e = [...this.disposables];
        this.disposables.clear();
        const a = [];
        for (let n = e.length - 1; n >= 0; n--) try {
          e[n].dispose();
        } catch (e) {
          a.push(e);
        }
        if (1 === a.length) throw a[0];
        if (a.length > 1) throw new AggregateError(a, "Encountered errors while disposing of store");
      }
    }
    function a_e(e) {
      const a = new t_e(e.onSubscriberError);
      let n = e.initialValue,
        t = !1;
      return [{
        send(e) {
          t || (n = e, a.send());
        },
        dispose() {
          t || (t = !0, a.clear());
        }
      }, {
        get: () => n,
        subscribe: e => t ? n_e : a.subscribe(e)
      }];
    }
    const n_e = {
      dispose() {}
    };
    class t_e {
      constructor(e) {
        this.onSubscriberError = e, this.subscribers = [];
      }
      subscribe(e) {
        const a = this.subscribers;
        a.push(e);
        let n = !1;
        return {
          dispose() {
            if (n) return;
            n = !0;
            const t = a.indexOf(e);
            t >= 0 && a.splice(t, 1);
          }
        };
      }
      send(...e) {
        for (const a of [...this.subscribers]) try {
          a(...e);
        } catch (e) {
          this.onSubscriberError(e);
        }
      }
      clear() {
        this.subscribers.length = 0;
      }
    }