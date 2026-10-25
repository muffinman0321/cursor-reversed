class oB {
    constructor(e, n) {
      this.context = e, this.requestTracker = n, this.disposables = [];
    }
    track(e, n) {
      for (const a of n.timeIntervalsTrackedMinutes) {
        const s = 6e4 * a - (Date.now() - e.startTrackingDateUnixMilliseconds);
        s > 0 && setTimeout(async () => {
          try {
            this.requestTracker.queueSnapshot({
              requestId: e.agentRequestId,
              name: `time-${a}`,
              readFile: async e => {
                try {
                  if ((await sB.promises.stat(e)).size > n.tooBigFileSizeBytes) return {
                    case: "tooBig"
                  };
                  return {
                    case: "contents",
                    contents: await sB.promises.readFile(e, "utf8")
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
            i.error("Failed to queue rl-5 snapshot", e);
          }
        }, s);
      }
    }
    isDoneTracking(e, n) {
      const a = Math.max(...n.timeIntervalsTrackedMinutes);
      return Date.now() - e.startTrackingDateUnixMilliseconds >= 1e3 * a * 60;
    }
    dispose() {
      for (const e of this.disposables) e.dispose();
    }
  }
  function tB(e) {
    return null === e ? [] : e.split("\n").map(e => e.endsWith("\r") ? e.slice(0, -1) : e);
  }
  class rB {
    constructor(e, n, a, s) {
      this.context = e, this.diffService = n, this.backendClientService = a, this.gitAPI = s, this.requestTrackingCache = new Map(), this.specificRequestTrackers = [], this.isDisposed = !1, this.abortController = new AbortController(), this.onDidFinishProcessingQueueEmitter = new t.EventEmitter(), this.onDidFinishProcessingQueue = this.onDidFinishProcessingQueueEmitter.event, this.disposables = [], this.queue = [], this.isQueueProcessing = !1, this.disposables.push(t.commands.registerCommand(Yx, e => {
        this.startTrackingRequest(e).catch(e => {
          i.error("Failed to start tracking request", e);
        });
      })), this.specificRequestTrackers.push(new aB(this.context, this, this.gitAPI)), this.specificRequestTrackers.push(new oB(this.context, this)), this.loadCache().catch(e => {
        i.error("Failed to load cache", e);
      });
    }
    async loadCache() {
      const e = await this.getConfig(),
        n = this.globalStoragePath();
      if (await xx.promises.stat(n).then(e => e.isDirectory()).catch(e => !1)) {
        const e = [],
          a = await xx.promises.readdir(n, {
            withFileTypes: !0
          });
        for (const s of a) if (s.isDirectory()) try {
          const a = Ux.join(n, s.name, "metadata.json"),
            o = await xx.promises.readFile(a, "utf8"),
            t = bx.fromJsonString(o);
          e.push(t);
        } catch (e) {
          await xx.promises.rm(Ux.join(n, s.name), {
            recursive: !0,
            force: !0
          });
        }
        const s = await this.getRequestIdsToPurge(e);
        s.push(...e.filter(e => 0 === e.workspaceId.length).map(e => e.agentRequestId));
        for (const e of s) await this.deleteRequest(e);
        for (const n of e) n.workspaceId === t.cursor.workspaceId() && this.requestTrackingCache.set(n.agentRequestId, n);
      }
      for (const n of this.requestTrackingCache.values()) {
        if (this.isDisposed) return;
        for (const a of this.specificRequestTrackers) a.track(n, e);
      }
    }
    async computeDiff(e, n, a) {
      const s = await this.diffService.computeLinesDiff({
        original: e,
        modified: n,
        ignoreTrimWhitespace: !0,
        maxComputationTimeMs: 500,
        skipDiffRefinement: !0
      });
      let o = Math.max(0, ...a.values()) + 1e6;
      return {
        timedOut: s.timedOut,
        changes: s.changes.map(e => ({
          originalEndLineNumberExclusiveOneIndexed: e.originalRange.endLineNumberExclusiveOneIndexed,
          originalStartLineNumberOneIndexed: e.originalRange.startLineNumberOneIndexed,
          modifiedEndLineNumberExclusiveOneIndexed: e.modifiedRange.endLineNumberExclusiveOneIndexed,
          modifiedStartLineNumberOneIndexed: e.modifiedRange.startLineNumberOneIndexed,
          addedLines: n.slice(e.modifiedRange.startLineNumberOneIndexed - 1, e.modifiedRange.endLineNumberExclusiveOneIndexed - 1),
          tokenizedAddedLines: (() => {
            const s = [];
            for (let t = e.modifiedRange.startLineNumberOneIndexed - 1; t < e.modifiedRange.endLineNumberExclusiveOneIndexed - 1; t++) {
              const e = n[t],
                r = a.get(e);
              void 0 !== r ? s.push(r) : (a.set(e, o), s.push(o), o++);
            }
            return s;
          })()
        }))
      };
    }
    globalStoragePath() {
      return Ux.join(this.context.globalStoragePath, "checkpoints");
    }
    storagePath(e) {
      return Ux.join(this.globalStoragePath(), e);
    }
    async getConfig() {
      const e = Date.now();
      if (void 0 !== this.configCache && this.configCache.expiresAt > e) return this.configCache.value;
      const n = await t.commands.executeCommand(Bx.GetCachedServerConfig),
        a = n?.onlineMetricsConfig ?? new Ax({});
      return this.configCache = {
        value: a,
        expiresAt: e + 3e5
      }, a;
    }
    async getGitInfos(e) {
      const n = [],
        a = new Set();
      for (const s of e) {
        const e = this.gitAPI?.getRepository(t.Uri.file(s))?.rootUri.fsPath ?? null;
        n.push({
          fsPath: s,
          gitRoot: e
        }), null !== e && a.add(e);
      }
      const s = new Map();
      for (const e of a) try {
        const n = this.gitAPI?.getRepository(t.Uri.file(e))?.state.HEAD;
        n?.name && n.commit && s.set(e, {
          branch: n.name,
          commitHash: n.commit
        });
      } catch (n) {
        i.warn(`Failed to get head for git root ${e}`, n);
      }
      const o = new Map();
      for (const {
        fsPath: e,
        gitRoot: a
      } of n) o.set(e, Vx({
        gitRoot: a,
        gitRootToHead: s
      }));
      return o;
    }
    async startTrackingRequest(e) {
      if (0 === e.files.length) return;
      const n = Date.now(),
        a = await this.getConfig();
      await this.maybeCleanStorage();
      const s = await this.getGitInfos(e.files.map(e => e.fsPath)),
        o = this.storagePath(e.requestId);
      await xx.promises.mkdir(o, {
        recursive: !0
      });
      const r = Ux.join(o, "files");
      await xx.promises.mkdir(r, {
        recursive: !0
      });
      const l = Ux.join(o, "diffs");
      await xx.promises.mkdir(l, {
        recursive: !0
      });
      const d = [];
      let c = 0;
      for (const n of e.files) {
        const e = m();
        if (n.tooBig) {
          d.push({
            fsPath: n.fsPath,
            fileUuid: e,
            gitInfo: s.get(n.fsPath),
            tooBig: !0
          });
          continue;
        }
        const a = Ux.join(r, e);
        null !== n.startContents && (await xx.promises.writeFile(a, n.startContents), c += n.startContents?.length ?? 0);
        const o = tB(n.startContents),
          t = new Map();
        let i = 1;
        for (let e = 0; e < o.length; e++) {
          const n = o[e];
          t.has(n) || (t.set(n, i), i++);
        }
        const T = tB(n.endContents),
          p = await this.computeDiff(o, T, t),
          u = {
            fsPath: n.fsPath,
            fileUuid: e,
            fileSizeBytes: n.endContents?.length ?? 0,
            numLines: T.length,
            kind: null === n.startContents ? Rx.ADDED : null === n.endContents ? Rx.DELETED : Rx.MODIFIED,
            diffTimedOut: p.timedOut,
            diffChanges: p.changes,
            gitInfo: s.get(n.fsPath)
          },
          _ = Ux.join(l, e),
          k = new Ix(u).toJsonString();
        await xx.promises.writeFile(_, k), c += k.length, d.push({
          fsPath: n.fsPath,
          fileUuid: e,
          gitInfo: s.get(n.fsPath),
          tooBig: !1
        });
      }
      const T = new Map();
      for (const e of s.values()) "gitInfo" === e.info?.case && T.set(e.info.value.gitRoot, e);
      const p = {
          agentRequestId: e.requestId,
          requestFiles: d,
          deduplicatedGitInfos: Array.from(T.values()),
          numCommitsTracked: 0,
          startTrackingDateUnixMilliseconds: n,
          fileSizeBytes: c,
          workspaceId: t.cursor.workspaceId() ?? ""
        },
        u = new bx(p);
      await xx.promises.writeFile(Ux.join(o, "metadata.json"), u.toJsonString()), this.requestTrackingCache.set(e.requestId, u), await this.queueSnapshot({
        requestId: e.requestId,
        name: "initial",
        readFile: async n => {
          const a = e.files.find(e => e.fsPath === n);
          return a ? {
            case: "contents",
            contents: a.endContents
          } : (i.error(`File ${n} not found in args.files. Should not happen!`), {
            case: "contents",
            contents: null
          });
        },
        gitInfos: s,
        snapshotDateUnixMilliseconds: n
      });
      for (const e of this.specificRequestTrackers) e.track(u, a);
    }
    async deleteRequest(e) {
      try {
        const n = this.storagePath(e);
        await xx.promises.rm(n, {
          recursive: !0,
          force: !0
        }), this.requestTrackingCache.delete(e);
      } catch (n) {
        i.error(`Failed to delete request ${e}`, n);
      }
    }
    async getRequestIdsToPurge(e) {
      const n = await this.getConfig(),
        a = [];
      let s = 0;
      const o = [];
      for (const t of e) Date.now() - t.startTrackingDateUnixMilliseconds > 1e3 * n.maxRequestRetentionSeconds || this.specificRequestTrackers.every(e => e.isDoneTracking(t, n)) ? a.push(t.agentRequestId) : (s += t.fileSizeBytes, o.push({
        requestId: t.agentRequestId,
        date: t.startTrackingDateUnixMilliseconds,
        sizeBytes: t.fileSizeBytes
      }));
      if (o.length > n.maxRequestsTracked || s > 1024 * n.maxRequestsTrackedMb * 1024) {
        o.sort((e, n) => e.date - n.date);
        for (let e = 0; e < o.length - n.maxRequestsTracked; e++) a.push(o[e].requestId), s -= o[e].sizeBytes;
        for (; s > 1024 * n.maxRequestsTrackedMb * 1024;) {
          const e = o.shift();
          if (void 0 === e) break;
          s -= e.sizeBytes, a.push(e.requestId);
        }
      }
      return a;
    }
    async maybeCleanStorage() {
      const e = await this.getRequestIdsToPurge(Array.from(this.requestTrackingCache.values()));
      for (const n of e) await this.deleteRequest(n);
    }
    async queueSnapshot(e) {
      for (this.queue.push(e); this.queue.length > 2e3;) this.queue.shift();
      this.processQueue();
    }
    processQueue() {
      this.isDisposed ? this.queue.length = 0 : this.isQueueProcessing || (async () => {
        if (0 === this.queue.length) return void this.onDidFinishProcessingQueueEmitter.fire();
        this.isQueueProcessing = !0;
        const e = m();
        try {
          const n = this.queue.shift();
          if (void 0 === n) return;
          await this.sendSnapshot(n, e);
        } catch (n) {
          i.error(`Failed to process queue element ${e}, continuing`, n);
        } finally {
          this.isQueueProcessing = !1, this.processQueue();
        }
      })().catch(e => {
        i.error("Failed to process queue", e);
      });
    }
    async persistRequestMetadata(e) {
      const n = this.requestTrackingCache.get(e);
      if (void 0 === n) return;
      const a = this.storagePath(e);
      (await xx.promises.stat(a).then(e => e.isDirectory()).catch(e => !1)) && (await xx.promises.writeFile(Ux.join(a, "metadata.json"), n.toJsonString()));
    }
    async sendSnapshot(e, n) {
      const a = await this.getConfig();
      if (!a.enabled) return;
      i.debug("Processing request", {
        requestId: e.requestId,
        name: e.name
      });
      const s = await this.getRequestMetadata(e.requestId),
        o = [],
        t = new Set();
      for (const e of s.requestFiles) e.tooBig && t.add(e.fsPath);
      for (const n of s.requestFiles) {
        if (t.has(n.fsPath)) continue;
        const a = await e.readFile(n.fsPath);
        "tooBig" !== a.case ? o.push({
          fsPath: n.fsPath,
          contents: a.contents,
          sizeBytes: a.contents ? a.contents.length : 0
        }) : t.add(n.fsPath);
      }
      const r = [],
        m = [];
      for (const n of s.requestFiles) {
        if (t.has(n.fsPath)) continue;
        const s = await (async () => {
            const a = Ux.join(this.storagePath(e.requestId), "diffs", n.fileUuid),
              s = await xx.promises.readFile(a, "utf8");
            return Ix.fromJsonString(s);
          })(),
          l = await (async () => {
            if (s.kind === Rx.ADDED) return null;
            const a = Ux.join(this.storagePath(e.requestId), "files", n.fileUuid);
            return await xx.promises.readFile(a, "utf8");
          })(),
          d = o.find(e => e.fsPath === n.fsPath);
        if (void 0 === d) {
          i.error(`File ${n.fsPath} not found in newFiles. Should not happen!`);
          continue;
        }
        const c = tB(d.contents),
          T = tB(l),
          p = new Map();
        let u = 1;
        for (let e = 0; e < T.length; e++) {
          const n = T[e];
          p.has(n) || (p.set(n, u), u++);
        }
        for (const e of s.diffChanges) for (let n = 0; n < e.tokenizedAddedLines.length; n++) {
          const a = e.tokenizedAddedLines[n],
            s = e.addedLines[n];
          void 0 !== s && void 0 !== a && p.set(s, a);
        }
        const _ = await this.computeDiff(T, c, p),
          k = {
            fsPath: n.fsPath,
            fileUuid: n.fileUuid,
            fileSizeBytes: d.sizeBytes,
            numLines: c.length,
            diffTimedOut: _.timedOut,
            diffChanges: _.changes,
            kind: 0 === c.length ? Rx.DELETED : 0 === T.length ? Rx.ADDED : Rx.MODIFIED,
            gitInfo: e.gitInfos.get(n.fsPath)
          };
        if (!a.sendFullAddedLinesInDiffChanges) {
          for (const e of k.diffChanges) e.addedLines = [];
          for (const e of s.diffChanges) e.addedLines = [];
        }
        a.sendOriginalFileContentsForInitialSnapshot && "initial" === e.name && (s.originalFileContents = l ?? void 0), r.push(k), m.push(s);
      }
      const l = {
          agentRequestId: s.agentRequestId,
          fileSnapshots: r,
          initialFileSnapshots: m,
          name: e.name,
          snapshotDateUnixMilliseconds: e.snapshotDateUnixMilliseconds,
          tooBigFiles: Array.from(t)
        },
        d = new Sx(l);
      if (this.isDisposed) return;
      const c = await this.backendClientService.getOnlineMetricsClient();
      var T;
      this.isDisposed || (await c.reportAgentSnapshot(d, {
        headers: (T = n, {
          "X-Request-ID": T,
          "X-Amzn-Trace-Id": `Root=${T}`
        }),
        signal: this.abortController.signal
      }));
    }
    async getRequestMetadata(e) {
      const n = this.requestTrackingCache.get(e);
      if (n) return n;
      const a = Ux.join(this.storagePath(e), "metadata.json"),
        s = await xx.promises.readFile(a, "utf8"),
        o = bx.fromJsonString(s);
      return this.requestTrackingCache.set(e, o), o;
    }
    dispose() {
      this.isDisposed = !0, this.abortController.abort(), this.queue.length = 0, this.requestTrackingCache.clear();
      for (const e of this.disposables) e.dispose();
      for (const e of this.specificRequestTrackers) e.dispose();
    }
  }
  const iB = 0,
    mB = 1;
  function lB() {
    return "enabled" === t.cursor.getPrivateInferenceEnablement() && (e = "online-metrics", Object.prototype.hasOwnProperty.call(o, e));
    var e;
  }
  const dB = {};
  function cB(e, n) {
    const a = new Map(),
      s = n => {
        let s,
          o,
          m = n.state.HEAD;
        const l = a.get(n);
        l && l.dispose();
        const d = n.state.onDidChange(() => {
          void 0 !== s && (clearTimeout(s), s = void 0), void 0 !== n.state.rebaseCommit && (o = Date.now()), s = setTimeout(async () => {
            s = void 0;
            let a = !1;
            if (void 0 !== m && (a = await async function (e, n, a, s) {
              const o = n.state.HEAD;
              if (r.debug(`shouldRunBugbot: head = ${o?.name}, lastHead = ${a?.name}, lastRebaseAt = ${s}`), void 0 === o) return r.debug("shouldRunBugbot: no head state"), !1;
              if (o.name !== a.name) return r.debug("shouldRunBugbot: checkout changed"), !1;
              if (void 0 === o.commit || o.commit === a.commit) return r.debug("shouldRunBugbot: commit is the same"), !1;
              if (void 0 !== s && Math.abs(Date.now() - s) < 1e4) return r.debug("shouldRunBugbot: just finished rebasing"), !1;
              let t;
              try {
                t = await n.getCommit(o.commit);
              } catch {
                return r.debug("shouldRunBugbot: failed to get commit"), !1;
              }
              if (t.parents.length > 1) return r.debug("shouldRunBugbot: merge commit"), !1;
              let i = !1;
              try {
                const a = (await e.rawGit.exec(n.rootUri.fsPath, ["var", "GIT_COMMITTER_IDENT"])).stdout.trim(),
                  s = (await e.rawGit.exec(n.rootUri.fsPath, ["check-mailmap", a])).stdout.trim(),
                  o = `${t.authorName} <${t.authorEmail}>`;
                r.trace(`shouldRunBugbot: committer_ident = '${a}'`), r.trace(`shouldRunBugbot: mailmap = '${s}'`), r.trace(`shouldRunBugbot: expected_committer_email = '${o}'`), s === o && void 0 !== t.commitDate && (i = Math.abs(Date.now() - t.commitDate.getTime()) < 3e4);
              } catch (e) {}
              if (!i) return r.debug("shouldRunBugBot: not authored by me recently"), !1;
              try {
                if (0 === (await e.rawGit.exec(n.rootUri.fsPath, ["merge-base", "--is-ancestor", "HEAD", "@{u}"])).exitCode) return r.debug("shouldRun: commit has been pushed"), !1;
              } catch {}
              return r.info("shouldRun: OK! Running local Agent Review on commit..."), !0;
            }(e, n, m, o), a && t.commands.executeCommand("cursor.runEditorBugbot", n.rootUri, n.state.HEAD?.commit)), a) try {
              t.scm.gitCommitWasRun(n.rootUri.fsPath);
            } catch (e) {
              i.error("Failed to notify git commit", e);
            }
            const l = n.state.HEAD;
            if (l?.commit && m?.commit !== l.commit && void 0 !== l.name && void 0 !== m?.name && l.name === m.name) {
              const e = t.commands.executeCommand("developer.aiCodeTracking.scoreCommitInternal", l.commit, n.rootUri.fsPath, {
                report: !0
              });
              e && "function" == typeof e.then && e.then(() => {}, e => {
                i.error("Failed to trigger commit scoring", e);
              });
            }
            m = n.state.HEAD;
          }, 5e3);
        });
        a.set(n, d);
      };
    for (const n of e.repositories) s(n);
    n.subscriptions.push(e.onDidOpenRepository(e => {
      s(e);
    }), e.onDidCloseRepository(e => {
      const n = a.get(e);
      n && (n.dispose(), a.delete(e));
    }), {
      dispose: () => a.forEach(e => e.dispose())
    });
  }
  let TB;
  async function pB(e) {
    if (!(await (void 0 === TB && (TB = Promise.resolve(t.cursor.getCursorExtensionsIsolationEnabled()).catch(() => !1)), TB))) return;
    let n;
    try {
      n = await async function () {
        const e = t.extensions.getExtension("vscode.git");
        if (!e) return void i.warn("Git extension not found");
        const n = e.isActive ? e.exports : await e.activate();
        if (n && n.enabled) return n.getAPI(1);
        i.warn("Git extension is not enabled");
      }();
    } catch (e) {
      i.error("Failed to get Git API", e);
    }
    r.init(), e.isDevelopment && i.init();
    const a = {
      supportedCommands: Object.keys(dB).filter(e => !0),
      runCommand: (e, n) => {
        if (e === Gx.GetCurrentIndexAndRecentCommits) {
          const e = (a = Gx.GetCurrentIndexAndRecentCommits, dB[a]);
          if (void 0 !== e) return e(n);
        }
        var a;
        return Promise.resolve(void 0);
      }
    };
    if (e.subscriptions.push(t.cursor.registerEverythingProvider(a)), n) try {
      await async function (e, n) {
        const a = t.scm.registerGitIgnoreProvider({
          areIgnored: async n => {
            if (0 === n.length) return [];
            const a = n.map(e => e instanceof t.Uri ? e : t.Uri.from(e)),
              s = new Map();
            for (let n = 0; n < a.length; n++) {
              const o = a[n],
                t = await e.openRepository(o);
              if (!t) continue;
              const r = t.rootUri.toString(),
                i = s.get(r);
              i ? (i.uris.push(o), i.indices.push(n)) : s.set(r, {
                repo: t,
                uris: [o],
                indices: [n]
              });
            }
            const o = new Array(n.length).fill(!1);
            let r = !1;
            const m = Array.from(s.values()).map(async ({
              repo: e,
              uris: n,
              indices: a
            }) => {
              const s = n.map(e => e.fsPath),
                t = await e.checkIgnore(s).catch(e => (r || (r = !0, i.warn("git check-ignore failed, treating files as not ignored", e)), new Set()));
              for (let e = 0; e < n.length; e++) {
                const n = s[e],
                  r = a[e];
                o[r] = t.has(n);
              }
            });
            return await Promise.all(m), o;
          }
        });
        n.subscriptions.push(a);
      }(n, e);
    } catch (e) {
      i.error("Failed to register git ignore provider", e);
    }
    let s,
      o,
      m = !1;
    const l = () => {
      if (m) return;
      if (function () {
        if (lB()) return !0;
        if (!t.cursor.isLocalMode) return !1;
        const e = t.cursor.getPrivacyModeEnum();
        return e === iB || e === mB;
      }()) return s?.dispose(), s = void 0, void (o ??= t.commands.registerCommand(Yx, () => {}));
      if (void 0 !== s) return;
      o?.dispose(), o = void 0;
      const a = new c(e),
        r = new Lx(e),
        i = new rB(e, a, r, n);
      s = t.Disposable.from(i, r, a);
    };
    l(), e.subscriptions.push({
      dispose: () => {
        m = !0, s?.dispose(), s = void 0, o?.dispose(), o = void 0;
      }
    }), t.cursor.isLocalMode && (e.subscriptions.push(t.cursor.onDidChangePrivacyModeEnum(l)), t.cursor.waitForTeamPrivacyModeFetched().then(l, () => {})), n && cB(n, e);
  }
  function uB() {}
  !function (e, n) {
    if (e in dB) throw new Error(`Action ${e} already registered`);
    dB[e] = n;
  }(Gx.GetCurrentIndexAndRecentCommits, async ({
    rootPath: e,
    rawUris: n
  }) => {
    const a = t.extensions.getExtension("vscode.git");
    if (void 0 === a) throw new Error("Git extension not found");
    const s = (await a.activate()).getAPI(1).repositories.find(n => n.rootUri.path === e);
    if (!s) throw new Error("No repository found");
    e.endsWith("/") || (e += "/");
    const o = await s.getCommit("HEAD").then(e => !0).catch(() => !1),
      r = n.map(n => t.Uri.parse(n).path.substring(e.length));
    return {
      diffs: o ? await Promise.all(r.map(e => s.diffWith("HEAD", e))) : await Promise.all(r.map(e => s.diffWith("4b825dc642cb6eb9a060e54bf8d69288fbee4904", e))),
      previousCommitMessages: (o ? await s.log({
        maxEntries: 10
      }) : []).map(e => e.message)
    };
  });
  const _B = exports;
  for (var kB in s) _B[kB] = s[kB];
  s.__esModule && Object.defineProperty(_B, "__esModule", {
    value: !0
  });