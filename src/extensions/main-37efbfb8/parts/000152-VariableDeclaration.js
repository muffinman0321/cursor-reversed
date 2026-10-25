const uTe = class e {
      constructor(e, a, n, t, s, o, r, i, m, d, l, p) {
        this.abortController = e, this.codebaseId = a, this.repoInfo = n, this.clientRepositoryInfo = t, this.repoClient = s, this.currentIndexingJobs = o, this.status = r, this.config = i, this.merkleClient = m, this.globalStatus = d, this.setSyncMerkleState = l, this.setSyncDeletesState = p, this.lastConfigCheckTime = 0, this.MAX_NUM_ITERATIONS = 1e7, this.syncFileListToServerCalled = !1;
      }
      async getUpdatedConfig() {
        try {
          const e = await aa.commands.executeCommand($e.GetCachedServerConfig);
          if (e && "object" == typeof e && "indexingConfig" in e) return e.indexingConfig;
        } catch (e) {
          Ln.warn("Failed to fetch updated indexing config:", e);
        }
      }
      async checkAndApplyConfigUpdates() {
        const a = Date.now();
        if (a - this.lastConfigCheckTime < e.CONFIG_CHECK_INTERVAL_MS) return !1;
        this.lastConfigCheckTime = a;
        const n = await this.getUpdatedConfig();
        if (!n) return !1;
        const t = n.maxConcurrentUploads !== this.config.maxConcurrentUploads || n.maxBatchBytes !== this.config.maxBatchBytes || n.maxBatchNumRequests !== this.config.maxBatchNumRequests || n.maxFileRetries !== this.config.maxFileRetries || n.syncConcurrency !== this.config.syncConcurrency || n.maxSyncMerkleBatchSize !== this.config.maxSyncMerkleBatchSize;
        return t && Ln.info("Applying updated indexing config during sync", {
          old: {
            maxConcurrentUploads: this.config.maxConcurrentUploads,
            maxBatchBytes: this.config.maxBatchBytes,
            maxBatchNumRequests: this.config.maxBatchNumRequests,
            maxFileRetries: this.config.maxFileRetries,
            syncConcurrency: this.config.syncConcurrency,
            maxSyncMerkleBatchSize: this.config.maxSyncMerkleBatchSize
          },
          new: {
            maxConcurrentUploads: n.maxConcurrentUploads,
            maxBatchBytes: n.maxBatchBytes,
            maxBatchNumRequests: n.maxBatchNumRequests,
            maxFileRetries: n.maxFileRetries,
            syncConcurrency: n.syncConcurrency,
            maxSyncMerkleBatchSize: n.maxSyncMerkleBatchSize
          }
        }), this.config = n, t;
      }
      reset() {
        this.currentIndexingJobs.reset();
      }
      setTotalNumEmbeddableFiles(e) {
        this.currentIndexingJobs.setTotalNumEmbeddableFiles(e);
      }
      getAbsolutePath(e) {
        if (!this.repoInfo.isMultiRoot) return Ile.join(Object.values(this.repoInfo.workspaceUris)[0].fsPath, e);
        if ("." === e || e === "." + Ile.sep) return o.MULTI_ROOT_ABSOLUTE_PATH;
        const a = e.split(Ile.sep),
          n = e.startsWith("." + Ile.sep);
        if (0 === a.length || n && 1 === a.length) throw new Error(`Relative path is empty: ${e}`);
        const t = n ? a[1] : a[0],
          s = this.repoInfo.workspaceUris[t];
        if (void 0 === s) throw new Error(`Workspace not found for root: ${t}, ${e}`);
        let r = n ? a.slice(2).join(Ile.sep) : a.slice(1).join(Ile.sep);
        return Ile.join(s.fsPath, r);
      }
      async updateNumberOfUploadJobs(e, a, n) {
        const t = this.merkleClient,
          s = await Promise.allSettled(a.map(async e => {
            const a = this.getAbsolutePath(e);
            return t.getAllDirFilesToEmbed(a).then(e => e.length);
          })),
          o = s.reduce((e, a) => "fulfilled" === a.status ? e + a.value : e, e.length);
        return Ln.info("setting numJobsToGo to " + o), this.currentIndexingJobs.setNumJobsToGo(o), o;
      }
      async startSync(e) {
        if ("onlyCallThisFromStartFastRemoteSync" !== e) return Cue("You must call this from startFastRemoteSync");
        const a = [],
          n = await this.merkleClient.getSubtreeHash(".");
        a.push({
          relativePath: ".",
          hash: n
        });
        const t = new Set(),
          s = new Set(),
          o = new Set(),
          r = new Set(),
          i = new Map(),
          m = new Gle(this.config.syncConcurrency);
        let d = 0;
        const l = [];
        for (this.setSyncMerkleState?.(Date.now()); (m.getCount() > 0 || a.length > 0) && d < this.MAX_NUM_ITERATIONS;) {
          if (d += 1, this.abortController.signal.aborted) return this.setSyncMerkleState?.(null), Cue("Aborted");
          if (0 === a.length) {
            Ln.info("Waiting on semaphore to be released", m.getCount()), await new Promise(e => setTimeout(e, 200));
            continue;
          }
          if (this.abortController.signal.aborted) return this.setSyncMerkleState?.(null), Cue("Aborted");
          const e = Math.min(a.length, this.config.maxSyncMerkleBatchSize || 1),
            n = [];
          for (let t = 0; t < e && a.length > 0; t++) {
            const e = a.pop();
            e && n.push(e);
          }
          if (0 === n.length) continue;
          Ln.debug(`[startSync]: Processing batch of ${n.length} subtrees`);
          const p = m.withSemaphore(async () => {
            if (this.abortController.signal.aborted) return Cue("Aborted");
            if (this.config.maxSyncMerkleBatchSize && this.config.maxSyncMerkleBatchSize > 1 && n.length > 1) {
              Ln.info("[startSync]: sending sync merkle subtree batch of size " + n.length);
              const e = await Iue(async () => await this.repoClient.syncMerkleSubtreeWithRetry({
                clientRepositoryInfo: this.clientRepositoryInfo,
                codebaseId: this.codebaseId,
                localPartialPaths: n.map(e => ({
                  hashOfNode: e.hash,
                  relativeWorkspacePath: Yue(e.relativePath, this.repoInfo.pathEncryptionScheme)
                }))
              }, this.abortController.signal));
              if (this.abortController.signal.aborted) return Cue("Aborted");
              if (!e.ok() || void 0 === e.v) return a.push(...n), Ln.warn("[startSync]: batch res not ok or undefined"), Nue("batch res not ok or undefined");
              const m = e.v;
              if (m.results && m.results.length > 0) for (let e = 0; e < m.results.length && e < n.length; e++) {
                const d = m.results[e],
                  l = n[e];
                await this.processSyncResult(d, l, a, s, i, t, r, o);
              }
            } else for (const e of n) {
              const n = await Iue(async () => await this.repoClient.syncMerkleSubtreeWithRetry({
                clientRepositoryInfo: this.clientRepositoryInfo,
                codebaseId: this.codebaseId,
                localPartialPath: {
                  hashOfNode: e.hash,
                  relativeWorkspacePath: Yue(e.relativePath, this.repoInfo.pathEncryptionScheme)
                },
                localPartialPaths: []
              }, this.abortController.signal));
              if (this.abortController.signal.aborted) return Cue("Aborted");
              if (!n.ok() || void 0 === n.v) {
                a.push(e), Ln.warn("[startSync]: res not ok or undefined");
                continue;
              }
              const m = n.v;
              await this.processSyncResult(m, e, a, s, i, t, r, o);
            }
            return Nue("Finished batch");
          });
          l.push(p);
        }
        this.setSyncMerkleState?.(null);
        if (d === this.MAX_NUM_ITERATIONS) return Ln.error("startSync: There is likely an infinite loop here."), Nue({
          failedUploadCount: 0,
          failedDeleteCount: 0,
          totalUploadCount: 0,
          totalDeleteCount: 0,
          failedSubtreeCount: 0,
          totalSubtreeCount: l.length,
          hitIterationLimit: !0
        });
        const p = await Promise.all(l);
        if (this.abortController.signal.aborted) return Cue("Aborted");
        const c = p.length;
        let u = 0;
        p.forEach(e => {
          e.isErr() && (u++, Ln.error(e.error()));
        }), u > 0 && Ln.warn(`Subtree walk completed with ${u}/${c} failures`), Ln.debug("[startSync]: ------------------"), Ln.debug("[startSync]: updates: " + JSON.stringify(Array.from(t), null, 2)), Ln.debug("[startSync]: newDirectoriesToSend: " + JSON.stringify(Array.from(s))), Ln.debug("[startSync]: newFilesToSend: " + JSON.stringify(Array.from(o))), Ln.debug("[startSync]: pathsToDelete: " + JSON.stringify(Array.from(r))), Ln.debug("[startSync]: ------------------");
        let T = [...Array.from(t), ...Array.from(o)];
        const _ = Array.from(s);
        let g = await this.updateNumberOfUploadJobs(T, _, this.repoInfo.workspaceUris);
        if (Ln.info("[startSync]: numJobs: " + g), g >= this.config.absoluteMaxNumberFiles) return Ln.error("Too many jobs to upload. Aborting."), this.status.set({
          case: "error",
          error: "Too many files to upload."
        }), Cue("Too many files to upload.");
        let k = Array.from(r);
        this.setSyncDeletesState?.(Date.now());
        const h = await this.deleteFileListFromServer(k),
          f = h.ok() ? h.v : {
            failedDeleteCount: k.length,
            totalDeleteCount: k.length
          };
        if (this.setSyncDeletesState?.(null), this.abortController.signal.aborted) return Cue("Aborted");
        for (const e of _) {
          let a = await this.merkleClient.getAllDirFilesToEmbed(this.getAbsolutePath(e));
          for (const e of a) T.push(wue(e, this.repoInfo));
        }
        const v = await this.syncFileListToServer(T.map(e => ({
          absolutePath: this.getAbsolutePath(e),
          relativePath: e,
          updateType: Lp.ADD
        })));
        if (this.abortController.signal.aborted) return Cue("Aborted");
        if (v.isErr()) return Ln.error("Failed to upload files."), Cue(v.error());
        const E = v.v;
        return Nue({
          failedUploadCount: E.failedUploadCount,
          failedDeleteCount: f.failedDeleteCount,
          totalUploadCount: E.totalUploadCount,
          totalDeleteCount: f.totalDeleteCount,
          failedSubtreeCount: u,
          totalSubtreeCount: c,
          hitIterationLimit: !1
        });
      }
      async startRepoUpload(e) {
        if (Ln.info("Starting repository upload from scratch."), "onlyCallThisFromStartFastRemoteSync" !== e) return Cue("You must call this from startFastRemoteSync");
        const a = await this.merkleClient.getAllFiles();
        if (this.abortController.signal.aborted) return Cue("Aborted");
        const n = await this.syncFileListToServer(a.map(e => ({
          absolutePath: e,
          relativePath: wue(e, this.repoInfo),
          updateType: Lp.ADD
        })));
        if (this.abortController.signal.aborted) return Cue("Aborted");
        if (n.isErr()) return Ln.error("Failed to upload files."), Cue(n.error());
        const t = n.v;
        return Nue({
          failedUploadCount: t.failedUploadCount,
          failedDeleteCount: 0,
          totalUploadCount: t.totalUploadCount,
          totalDeleteCount: 0,
          failedSubtreeCount: 0,
          totalSubtreeCount: 0,
          hitIterationLimit: !1
        });
      }
      async deletePathOnServer(e, a, n) {
        try {
          let t = [];
          try {
            const a = this.hackyGetSplineWhenYouCantRelyOnTree(e);
            t = a?.map(e => new mp({
              relativeWorkspacePath: Yue(e, this.repoInfo.pathEncryptionScheme),
              hashOfNode: ""
            }));
          } catch (e) {
            e instanceof Error && Ln.warn("hackyGetSplineWhenYouCantRelyOnTree failed: " + e.message);
          }
          Ln.debug("deleting directory: " + a);
          let s = await this.repoClient.deleteFastUpdateFileWithRetry({
            clientRepositoryInfo: {
              orthogonalTransformSeed: this.repoInfo.orthogonalTransformSeed
            },
            codebaseId: this.codebaseId,
            partialPath: {
              case: "directory",
              value: {
                relativeWorkspacePath: Yue(a, this.repoInfo.pathEncryptionScheme),
                hashOfNode: ""
              }
            },
            ancestorSpline: t,
            updateType: Lp.DELETE,
            fileUpdates: []
          }, n);
          return s.status === qp.SUCCESS ? Nue({
            relativePath: a
          }) : s.status === qp.EXPECTED_FAILURE ? Cue("Expected failure") : Cue("Unexpected failure");
        } catch (e) {
          return Cue(e);
        }
      }
      async deleteFileListFromServer(e) {
        const a = e.length;
        Ln.debug("Deleting " + a + " files from the server.");
        try {
          const n = [],
            t = 10;
          let s = 0,
            o = 0;
          for (; o < e.length;) {
            if (this.abortController.signal.aborted) return Cue("Aborted");
            if (s < t) {
              const a = e[o],
                t = this.getAbsolutePath(a),
                r = this.deletePathOnServer(t, a, this.abortController.signal);
              n.push(r), r.finally(() => s--), s++, o++;
            } else await new Promise(e => setTimeout(e, 300));
          }
          const r = await Promise.allSettled(n);
          let i = 0;
          for (const e of r) ("rejected" === e.status || "fulfilled" === e.status && e.value.isErr()) && i++;
          return i > 0 && Ln.warn(`Delete completed with ${i}/${a} failures`), Ln.debug("[startSync]: pathsToDeleteResults: " + JSON.stringify(r)), Nue({
            failedDeleteCount: i,
            totalDeleteCount: a
          });
        } catch (e) {
          return Cue(e);
        }
      }
      async syncFileListToServer(e, a) {
        if (this.abortController.signal.aborted) return Cue("Aborted");
        if (Ln.info(`Uploading ${e.length} files.`), this.syncFileListToServerCalled) throw new Error("syncFileListToServer should only be called once in the life of the indexing job!");
        this.syncFileListToServerCalled = !0;
        const n = await this.merkleClient.getNumEmbeddableFiles();
        if (Ln.info("Total number of files to embed: " + n), this.abortController.signal.aborted) return Ln.info("Aborted"), Cue("Aborted");
        Ln.info("Not aborted"), this.status.set({
          case: "indexing"
        }), this.globalStatus.set({
          case: "indexing",
          numFiles: n
        }), this.currentIndexingJobs.setTotalNumEmbeddableFiles(n), this.currentIndexingJobs.setNumJobsToGo(e.length), this.currentIndexingJobs.setJobs([]);
        let t = 0,
          s = 0;
        const o = e.length,
          r = e.map(e => ({
            ...e,
            errorCount: 0
          }));
        let i = {
            current: Math.max(1, Math.min(2, this.config.maxConcurrentUploads))
          },
          m = {
            current: 0
          },
          d = 0;
        const l = new nTe(3e5),
          p = new nTe(3e5),
          c = {
            current: Date.now() - 6e4
          },
          u = (e, a, n) => {
            if (e) m.current > 0 ? m.current = Math.max(0, m.current / 2 - 100) : p.getCurrentValue() / l.getCurrentValue() < .1 && (i.current = Math.min(this.config.maxConcurrentUploads, i.current + 1));else {
              if (p.getCurrentValue() / l.getCurrentValue() < .3 && !0 !== a) return;
              if (c.current > Date.now() - 3e4 && !0 !== a) return;
              c.current = Date.now(), 1 !== i.current && !0 !== a || (m.current = function (e) {
                const a = Math.min(e.maxWaitMs, 2 * (e.localWaitMs + 100)),
                  n = void 0 !== e.retryAfterMs && Number.isFinite(e.retryAfterMs) ? Math.max(0, e.retryAfterMs) : 0,
                  t = Math.min(e.maxWaitMs, Math.max(a, n)),
                  s = .1 * t * (2 * (e.randomFn ?? Math.random)() - 1);
                return Math.max(0, Math.round(t + s));
              }({
                localWaitMs: m.current,
                retryAfterMs: !0 === a ? n : void 0,
                maxWaitMs: 12e4
              }), d = Math.max(d, Date.now() + m.current)), i.current = Math.max(1, i.current / 2);
            }
          };
        Ln.info("Starting while loop.");
        let T = Math.max(this.config.maxBatchBytes ?? 2097152, 1),
          _ = Math.max(this.config.maxBatchNumRequests ?? 1, 1);
        for (; r.length > 0 || this.currentIndexingJobs.length > 0;) {
          if (this.abortController.signal.aborted) return Cue("Aborted");
          if (await this.checkAndApplyConfigUpdates()) {
            const e = T,
              a = _,
              n = i.current;
            T = Math.max(this.config.maxBatchBytes ?? 2097152, 1), _ = Math.max(this.config.maxBatchNumRequests ?? 1, 1), i.current = Math.min(i.current, this.config.maxConcurrentUploads), Ln.info("Applied config changes to sync variables", {
              maxBatchBytes: {
                old: e,
                new: T
              },
              maxBatchNumRequests: {
                old: a,
                new: _
              },
              concurrentUploads: {
                old: n,
                new: i.current
              }
            });
          }
          for (Ln.debug("fileQueue.length: " + r.length); this.currentIndexingJobs.length >= i.current || 0 === r.length;) {
            if (Ln.debug("Waiting for jobs to finish. currentIndexingJobs.length: " + this.currentIndexingJobs.length + " concurrentUploads.current: " + i.current + " fileQueue.length: " + r.length), this.abortController.signal.aborted) return Cue("Aborted");
            if (0 === this.currentIndexingJobs.length) break;
            for (; this.currentIndexingJobs.length > 0;) {
              const e = this.currentIndexingJobs.getJobs(),
                n = await Promise.race(e.map(e => e.future)),
                o = n.jobId,
                i = n.error;
              let m = e.findIndex(e => e.id === o);
              if (-1 !== m) {
                const a = e.splice(m, 1);
                if (this.currentIndexingJobs.setJobs(e), t += 1, 1 !== a.length) throw Ln.error("VIOLATION: Completed job length is not 1"), new Error("VIOLATION: Completed job length is not 1");
                if (void 0 === i || "" === i) Ln.info("Completed job successfully: " + this.codebaseId + " " + a[0].relativePath), l.incr(1), u(!0), this.currentIndexingJobs.updateNumJobsToGo(-1);else {
                  if (!0 === n.errorIsFatal) return this.currentIndexingJobs.updateNumJobsToGo(-1), Cue(i ?? "Unknown fatal error");
                  !0 === n.errorIsRetryable ? (Ln.warn("Completed job unsuccessfully, will retry: " + a[0].relativePath + " error: " + i), p.incr(1), u(!1, n.errorIsRateLimitError, n.retryAfterMs), a[0].errorCount < this.config.maxFileRetries ? r.push({
                    absolutePath: a[0].absolutePath,
                    errorCount: a[0].errorCount + 1,
                    relativePath: a[0].relativePath,
                    updateType: a[0].updateType
                  }) : (this.currentIndexingJobs.updateNumJobsToGo(-1), s++, Ln.warn("Ignoring file because it has too many errors: " + a[0].relativePath))) : (this.currentIndexingJobs.updateNumJobsToGo(1), s++, Ln.debug(`Non-retryable error for file ${a[0].relativePath}: ` + i));
                }
              }
              if (t % 50 == 0 && Ln.info("Completed " + t + " jobs for absoluteDirectoryPath: " + a), _ > 1) {
                if ("none" === (await Promise.race(this.currentIndexingJobs.getJobs().map(e => e.future).concat(Promise.resolve({
                  jobId: "none"
                })))).jobId) break;
              }
            }
          }
          if (0 === r.length) continue;
          const e = Math.max(0, d - Date.now());
          if (await Due(e, this.abortController.signal), this.abortController.signal.aborted) return Cue("Aborted");
          Date.now() >= d && (d = 0);
          const n = [];
          let o = 0;
          for (; r.length > 0 && o < T && this.currentIndexingJobs.length + n.length < i.current && n.length < _;) {
            const e = r[0];
            try {
              const a = await (0, Nle.stat)(e.absolutePath);
              if (a.size > sTe) {
                Ln.debug(`Skipping oversized file from index queue (${a.size} bytes)`), r.shift(), this.currentIndexingJobs.updateNumJobsToGo(-1);
                continue;
              }
              if (o + a.size > T && n.length > 0) break;
              o += a.size, n.push(r.shift());
            } catch {
              r.shift();
            }
          }
          if (0 === n.length) continue;
          const m = (async () => {
            const e = [];
            for (const a of n) {
              let n;
              try {
                n = this.getSpline(a.absolutePath);
              } catch {
                return {
                  jobId: a.relativePath,
                  error: "weird spline",
                  errorIsRetryable: !0,
                  errorIsFatal: !1,
                  errorIsRateLimitError: !1
                };
              }
              e.push({
                absolutePath: a.absolutePath,
                relativePath: a.relativePath,
                pathFromFileToRoot: n,
                updateType: a.updateType
              });
            }
            e.length > 1 && Ln.info(`syncing batch of ${e.length} files and ${o} bytes`);
            const a = await this.syncFile(e);
            if (a.ok()) return {
              status: qp.SUCCESS
            };
            {
              const e = a.err;
              return {
                status: e.errorIsRetryable ? qp.FAILURE : qp.EXPECTED_FAILURE,
                error: e.error,
                errorIsRetryable: e.errorIsRetryable,
                errorIsFatal: e.errorIsFatal,
                errorIsRateLimitError: e.errorIsRateLimitError,
                retryAfterMs: e.retryAfterMs
              };
            }
          })();
          for (const e of n) {
            const a = (0, Zre.randomUUID)();
            this.currentIndexingJobs.push({
              id: a,
              future: m.then(e => ({
                jobId: a,
                error: e.status === qp.SUCCESS ? void 0 : e.error || "failure",
                errorIsRetryable: void 0 !== e.errorIsRetryable ? e.errorIsRetryable : e.status !== qp.EXPECTED_FAILURE,
                errorIsFatal: e.errorIsFatal || !1,
                errorIsRateLimitError: e.errorIsRateLimitError || !1,
                retryAfterMs: e.retryAfterMs
              })),
              relativePath: e.relativePath,
              absolutePath: e.absolutePath,
              errorCount: e.errorCount,
              updateType: e.updateType,
              startTime: Date.now()
            });
          }
        }
        if (Ln.debug("Finished uploading files in the while loop."), this.abortController.signal.aborted) return Cue("Aborted");
        const g = this.currentIndexingJobs.getJobs();
        if (await Promise.allSettled(g.map(e => e.future)), this.abortController.signal.aborted) return Cue("Aborted");
        this.status.set({
          case: "creating-index"
        });
        try {
          const e = await lTe(this.repoInfo.workspaceUris);
          await this.repoClient.ensureIndexCreatedWithRetry({
            repository: {
              ...this.repoInfo.export(),
              isLocal: !0,
              numFiles: 0,
              isTracked: !1,
              remoteNames: e.remoteNames,
              remoteUrls: e.remoteUrls,
              workspaceUri: rTe(this.repoInfo.workspaceUris, this.repoInfo.pathEncryptionScheme)
            }
          }, this.abortController.signal);
        } catch (e) {
          if (this.abortController.signal.aborted) return Cue("Aborted");
          if (e instanceof oa && e.code === na.Canceled) return Cue("Aborted");
          let a = e ? e.toString() : "Unknown error";
          return this.status.set({
            case: "error",
            error: "Creating index failed: " + a
          }), Cue(e);
        }
        return this.abortController.signal.aborted ? Cue("Aborted") : (Ln.debug("Should set to synced."), this.status.set({
          case: "synced"
        }), this.currentIndexingJobs.setNumJobsToGo(0), this.currentIndexingJobs.forceUpdateProgressBar(), this.currentIndexingJobs.setJobs([]), s > 0 && Ln.warn(`Sync completed with ${s}/${o} failed uploads`), Nue({
          failedUploadCount: s,
          failedDeleteCount: 0,
          totalUploadCount: o,
          totalDeleteCount: 0,
          failedSubtreeCount: 0,
          totalSubtreeCount: 0,
          hitIterationLimit: !1
        }));
      }
      async syncFile(e) {
        try {
          const a = [];
          let n = 0;
          for (const t of e) {
            const e = t.pathFromFileToRoot.map(e => wue(e, this.repoInfo)).map(e => new mp({
              relativeWorkspacePath: Yue(e, this.repoInfo.pathEncryptionScheme),
              hashOfNode: ""
            }));
            try {
              const e = await (0, Nle.stat)(t.absolutePath);
              if (e.size > sTe) {
                Ln.debug(`syncFile skipping oversized file (${e.size} bytes)`);
                continue;
              }
            } catch {
              continue;
            }
            const s = await aa.workspace.fs.readFile(aa.Uri.file(t.absolutePath)),
              o = new TextDecoder("utf-8").decode(s),
              r = Eue(o);
            n += s.length, a.push({
              partialPath: {
                case: "localFile",
                value: {
                  file: {
                    relativeWorkspacePath: Yue(t.relativePath, this.repoInfo.pathEncryptionScheme),
                    contents: o
                  },
                  unencryptedRelativeWorkspacePath: t.relativePath,
                  hash: r
                }
              },
              ancestorSpline: e,
              updateType: t.updateType
            });
          }
          if (0 === a.length) return Nue(!0);
          const t = {
            codebaseId: this.codebaseId,
            clientRepositoryInfo: this.clientRepositoryInfo,
            fileUpdates: a,
            updateType: Lp.BATCH
          };
          1 === a.length && (t.partialPath = a[0].partialPath, t.ancestorSpline = a[0].ancestorSpline, t.updateType = a[0].updateType, t.fileUpdates = []);
          let s = await this.repoClient.fastUpdateFileV2(t, this.abortController.signal);
          return s.status === qp.FAILURE ? Cue({
            error: "Failed to sync file (unexpected)",
            errorIsFatal: !1,
            errorIsRetryable: !0,
            errorIsRateLimitError: !1
          }) : s.status === qp.EXPECTED_FAILURE ? Cue({
            error: "Failed to sync file (expected)",
            errorIsFatal: !1,
            errorIsRetryable: !1,
            errorIsRateLimitError: !1
          }) : s.status === qp.SUCCESS ? Nue(!0) : Cue({
            error: "Bad unexpected error",
            errorIsFatal: !1,
            errorIsRetryable: !0,
            errorIsRateLimitError: !1
          });
        } catch (e) {
          if (!(e instanceof oa)) return Cue({
            error: "Bad unexpected error",
            errorIsFatal: !1,
            errorIsRetryable: !0,
            errorIsRateLimitError: !1
          });
          if (e.code === na.Canceled) return Cue({
            error: "Bad unexpected error",
            errorIsFatal: !1,
            errorIsRetryable: !0,
            errorIsRateLimitError: !1
          });
          const a = function (e) {
            const a = e.findDetails(nm).find(e => e instanceof nm);
            return a || null;
          }(e);
          return null != a && function (e) {
            return e.error === tm.FREE_USER_RATE_LIMIT_EXCEEDED || e.error === tm.PRO_USER_RATE_LIMIT_EXCEEDED;
          }(a) ? Cue({
            error: "Rate limit error. " + e.rawMessage,
            errorIsFatal: !1,
            errorIsRetryable: !0,
            errorIsRateLimitError: !0,
            retryAfterMs: Pue(e)
          }) : null != a && function (e) {
            return e.error === tm.FREE_USER_USAGE_LIMIT || e.error === tm.PRO_USER_USAGE_LIMIT;
          }(a) ? Cue({
            error: `Usage limit error. ${e.rawMessage}`,
            errorIsFatal: !0,
            errorIsRetryable: !1,
            errorIsRateLimitError: !1
          }) : e.code === na.ResourceExhausted ? Cue({
            error: "Rate limit error: " + e.rawMessage,
            errorIsFatal: !1,
            errorIsRetryable: !0,
            errorIsRateLimitError: !0,
            retryAfterMs: Pue(e)
          }) : eTe(e, 0).shouldRetry ? Cue({
            error: "Weird error: " + e,
            errorIsFatal: !1,
            errorIsRetryable: !0,
            errorIsRateLimitError: !1
          }) : Cue({
            error: "Permanent fast update error: " + e.rawMessage,
            errorIsFatal: !1,
            errorIsRetryable: !1,
            errorIsRateLimitError: !1
          });
        }
      }
      getSpline(e) {
        return this.hackyGetSplineWhenYouCantRelyOnTree(e);
      }
      hackyGetSplineWhenYouCantRelyOnTree(e) {
        let a = [],
          n = e,
          t = 1e3;
        for (; t > 0;) {
          t -= 1;
          const e = Ile.dirname(n),
            s = wue(e, this.repoInfo);
          if (this.repoInfo.isMultiRoot && void 0 !== this.repoInfo.workspaceUris[s.replace("." + Ile.sep, "")]) {
            a.push(e), a.push(o.MULTI_ROOT_ABSOLUTE_PATH);
            break;
          }
          if ("." === s) {
            a.push(e);
            break;
          }
          a.push(e), n = e;
        }
        return a;
      }
      async processSyncResult(e, a, n, t, s, r, i, m) {
        const d = a.relativePath,
          l = this.getAbsolutePath(d);
        if ("responseSizeLimitExceeded" === e.result?.case) return n.push(a), void Ln.warn(`[startSync]: Response size limit exceeded for ${d}`);
        if ("match" === e.result?.case || void 0 === e.result?.value) return void Ln.debug(`[startSync]: ${d} is synced`);
        const p = e.result?.value?.children || [];
        if (0 === p.length) return void t.add(d);
        p.forEach(e => {
          e.relativeWorkspacePath = Jue(e.relativeWorkspacePath, this.repoInfo.pathEncryptionScheme);
        });
        const c = p.map(e => e.relativeWorkspacePath),
          u = c.map(async e => {
            try {
              let a = await this.merkleClient.getSubtreeHash(e);
              return s.set(e, a), a;
            } catch (e) {
              return Ln.debug("[startSync]: EXPECTED ERROR IF SERVER IS OUT OF SYNC filetree hash error: " + e), "-1";
            }
          }),
          T = await Promise.all(u);
        if (this.abortController.signal.aborted) return;
        const _ = p.filter((e, a) => "-1" === T[a] || "" === T[a]);
        _.forEach(e => {
          i.add(e.relativeWorkspacePath);
        });
        const g = p.filter((e, a) => {
          const n = T[a];
          return e.hashOfNode !== n && "-1" !== n && "" !== n;
        });
        let k = [];
        if (l === o.MULTI_ROOT_ABSOLUTE_PATH) k = Object.values(this.repoInfo.workspaceUris).filter(e => (0, jce.existsSync)(e.fsPath)).map(e => {
          let a = new jce.Dirent();
          return a.name = e.fsPath, a.path = e.fsPath, a.isDirectory = () => !0, a.isFile = () => !1, Promise.resolve(a);
        });else {
          k = (await (0, Nle.readdir)(l, {
            encoding: "utf-8",
            withFileTypes: !0,
            recursive: !1
          })).map(e => (e.path = Ile.join(l, e.name), e)).map(async e => {
            let a = !1;
            try {
              "" === (await this.merkleClient.getSubtreeHash(wue(e.path, this.repoInfo))) && (a = !0);
            } catch (e) {
              a = !0;
            }
            return a ? -1 : e;
          });
        }
        const h = await Promise.all(k),
          f = [];
        for (const e of h) -1 !== e && f.push(e);
        const v = f.filter(e => e.isFile()).map(e => wue(e.path, this.repoInfo)),
          E = g.filter(e => v.includes(e.relativeWorkspacePath));
        E.forEach(e => {
          r.add(e.relativeWorkspacePath);
        });
        const y = f.filter(e => e.isDirectory()).map(e => wue(e.path, this.repoInfo)),
          S = g.filter(e => y.includes(e.relativeWorkspacePath));
        S.forEach(e => {
          n.push({
            relativePath: e.relativeWorkspacePath,
            hash: s.get(e.relativeWorkspacePath)
          });
        });
        const R = y.filter(e => !c.includes(e)),
          N = v.filter(e => !c.includes(e));
        if (R.forEach(e => t.add(e)), N.forEach(e => m.add(e)), 0 === _.length && 0 === E.length && 0 === S.length && 0 === R.length && 0 === N.length) {
          let e = !1;
          if (v.length > 0) for (const a of v) {
            if ((await (0, Nle.stat)(this.getAbsolutePath(a))).size <= 2097152) {
              r.add(a), e = !0;
              break;
            }
          }
          if (!e && y.length > 0) {
            const e = y[0];
            t.add(e);
          }
        }
      }
    };
    uTe.CONFIG_CHECK_INTERVAL_MS = 3e4;
    let TTe = uTe;
    async function _Te(e) {
      try {
        return !!((await aa.workspace.fs.stat(aa.Uri.file(e))).type & aa.FileType.Directory);
      } catch {
        return !1;
      }
    }
    function gTe(e) {
      const a = Ile.normalize(Ile.resolve(e));
      return "win32" === process.platform ? a.toLowerCase() : a;
    }
    const kTe = {
        UNSPECIFIED: 0,
        WORKSPACE_ROOT: 10,
        HOME_DIRECTORY: 11,
        DOT_CURSOR: 6,
        DOT_CLAUDE: 7,
        DOT_CODEX: 8,
        DOT_AGENTS: 9,
        GIT_MAIN_WORKTREE_ROOT: 1,
        GIT_LINKED_WORKTREE_ROOT: 3,
        PLAIN_DIRECTORY: 5
      },
      hTe = new Set(Object.values(kTe));
    function fTe(e) {
      return e === kTe.UNSPECIFIED || e === kTe.GIT_MAIN_WORKTREE_ROOT || e === kTe.GIT_LINKED_WORKTREE_ROOT || e === kTe.PLAIN_DIRECTORY;
    }
    const vTe = {
        USER_MACHINE: 1,
        CURSOR_CLOUD: 2,
        SAND_BOX: 3
      },
      ETe = new Set(Object.values(vTe));
    class yTe {
      constructor(e) {
        this.value = e;
        const a = this.preferredEmbeddingModel;
        Ln.info("InternalRepoInfo constructor with preferredEmbeddingModel", a);
      }
      get pathEncryptionScheme() {
        return this.value.pathEncryptionScheme;
      }
      get pathEncryptionKey() {
        return this.value.pathEncryptionKey;
      }
      get pathEncryptionKeySHA256Hash() {
        return eie().createHash("sha256").update(this.value.pathEncryptionKey + "_PATH_KEY_HASH_SHA256").digest("hex");
      }
      get legacyRepoName() {
        return this.value.legacyRepoName;
      }
      get repoName() {
        return this.value.repoName;
      }
      get repoOwner() {
        return this.value.repoOwner;
      }
      get relativeWorkspacePath() {
        return this.value.relativeWorkspacePath;
      }
      get workspaceUris() {
        return this.value.workspaceUris;
      }
      get orthogonalTransformSeed() {
        return this.value.orthogonalTransformSeed;
      }
      get preferredEmbeddingModel() {
        const e = aa.cursor.preferredEmbeddingModel();
        return void 0 === this.value.preferredEmbeddingModel || this.value.preferredEmbeddingModel === ti.UNSPECIFIED || void 0 !== e && e !== ti.UNSPECIFIED ? e : this.value.preferredEmbeddingModel;
      }
      get isMultiRoot() {
        return Object.values(this.workspaceUris).length > 1;
      }
      export() {
        return {
          repoName: this.repoName,
          repoOwner: this.repoOwner,
          relativeWorkspacePath: this.relativeWorkspacePath,
          workspaceUris: this.workspaceUris,
          orthogonalTransformSeed: this.orthogonalTransformSeed,
          preferredEmbeddingModel: this.preferredEmbeddingModel
        };
      }
    }
    const STe = new Wie({
        maxConcurrentUploads: 50,
        absoluteMaxNumberFiles: 1e5,
        maxFileRetries: 20,
        syncConcurrency: 20,
        autoIndexingMaxNumFiles: 1e4,
        indexingPeriodSeconds: 600,
        copyStatusCheckPeriodSeconds: 1,
        copyTimeoutSeconds: 3600,
        maxBatchBytes: 2097152,
        maxBatchNumRequests: 1,
        maxSyncMerkleBatchSize: 1
      }),
      RTe = "codebase_telemetry_v1_deprecation";
    function NTe() {
      return "enabled" === aa.cursor.getPrivateInferenceEnablement() && s("codebase-indexing");
    }